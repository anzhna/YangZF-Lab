---
title: RAG 系统拆解:文档切分、向量检索与 Rerank
date: 2026-06-12
tag: AI
excerpt: 从 0 到 1 搭建 RAG 知识库,理解文档切分策略、向量检索原理与重排序模型的作用。
---

## 一、RAG 是什么

**RAG(Retrieval-Augmented Generation)** 通过"先检索、再生成"的方式,让大模型基于私有知识库精准回答问题。

## 二、RAG 工作流程

```
用户问题
   ↓
1. 文档切分(Chunking)
   ↓
2. 向量化(Embedding)
   ↓
3. 向量检索(找出 Top-K 相关片段)
   ↓
4. Rerank 重排序
   ↓
5. 拼接 Prompt → 大模型生成回答
```

## 三、文档切分策略

切分质量直接决定检索效果。

### 3.1 固定长度切分

最简单,但容易切断语义:

```python
chunks = [text[i:i+500] for i in range(0, len(text), 500)]
```

### 3.2 语义切分

按段落 / 标题 / 句号切分,保留完整语义:

- Markdown 文档按 `##` 标题切分
- 长段落按句号切分
- 切片之间保留 50~100 字符重叠

## 四、向量检索

### 4.1 Embedding 模型选择

| 模型 | 维度 | 中文支持 | 说明 |
|---|---|---|---|
| text-embedding-ada-002 | 1536 | 一般 | OpenAI 闭源 |
| bge-large-zh | 1024 | 优秀 | 中文场景首选 |
| 百炼 Embedding | 1536 | 优秀 | 阿里云服务 |

### 4.2 向量数据库对比

- **Milvus**:功能强,部署复杂
- **Qdrant**:轻量,Rust 实现
- **PostgreSQL + pgvector**:与业务库统一
- **Redis Stack**:已有 Redis 可复用

## 五、Rerank 重排序

向量检索召回 Top-20,但排序可能不准。**Rerank 模型**用更重的模型重新打分,挑出最相关的 Top-5。

```python
# 用 bge-reranker 重排
from FlagEmbedding import FlagReranker
reranker = FlagReranker('BAAI/bge-reranker-large')
scores = reranker.compute_score([
    [query, doc1], [query, doc2], [query, doc3]
])
```

## 六、总结

RAG 的核心不是大模型,而是**检索质量**。文档切分 + 向量检索 + Rerank 三件套,决定了回答的上限。
