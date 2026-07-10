---
title: Redis 多级缓存实战:从布隆过滤器到缓存雪崩防御
date: 2026-07-09
tag: Redis
excerpt: 深入分析多级缓存架构的设计与落地,涵盖布隆过滤器、缓存穿透、雪崩、击穿的全套防御方案。
---

## 引言

在高并发场景下,缓存是保护数据库的核心手段。但单层缓存远远不够——**多级缓存**配合**布隆过滤器**与**缓存防御体系**才是生产级方案。

本文结合医院智能挂号系统的实战经验,梳理一套可落地的缓存架构。

## 一、为什么需要多级缓存

单层 Redis 缓存存在两个问题:

1. **Redis 故障时,所有请求打到数据库** → 数据库瞬间雪崩
2. **热点 key 占用 Redis 大量内存** → 冷数据被淘汰

多级缓存的核心思路是:

```
请求 → 本地缓存 → 分布式缓存 → 数据库
```

## 二、布隆过滤器:缓存穿透的克星

### 2.1 缓存穿透

> 用户请求一个**数据库中根本不存在**的数据,缓存永远无法命中,每次请求都打到数据库。

### 2.2 布隆过滤器原理

布隆过滤器用一个**位数组 + 多个哈希函数**判断元素是否在集合中:

```java
// 伪代码:写入元素
public void put(String key) {
    for (HashFunction f : hashFunctions) {
        bits[f.hash(key) % size] = 1;
    }
}

// 判断元素是否存在
public boolean mightContain(String key) {
    for (HashFunction f : hashFunctions) {
        if (bits[f.hash(key) % size] == 0) return false;
    }
    return true; // 可能有误判
}
```

### 2.3 落地:Redisson 的 RBloomFilter

```java
RBloomFilter<Long> bloomFilter = redisson.getBloomFilter("doctor:bloom");
bloomFilter.tryInit(100000L, 0.01); // 10万容量,1% 误判率

// 数据库写入时同步更新布隆过滤器
bloomFilter.add(doctorId);

// 查询前先校验
if (!bloomFilter.contains(doctorId)) {
    return null; // 直接拦截,不打数据库
}
```

## 三、缓存雪崩防御

### 3.1 雪崩成因

大量缓存**同一时间失效**,请求全部打到数据库。

### 3.2 防御方案

| 方案 | 实现 | 适用场景 |
|---|---|---|
| 过期时间随机 | `ttl + random(60s)` | 简单有效 |
| 多级缓存 | Caffeine + Redis | Redis 故障兜底 |
| 互斥锁 | 单 key 单线程回源 | 防止击穿 |
| 永不过期 | 后台异步刷新 | 核心热点 |

## 四、总结

多级缓存不是银弹,需要根据业务场景组合:

- **普通数据**:Redis + 过期时间随机
- **热点数据**:Caffeine + Redis + 互斥锁
- **核心配置**:Redis 永不过期 + 后台刷新

> 缓存的本质是用空间换时间,但**用错了空间,换不来时间**。
