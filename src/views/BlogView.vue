<template>
  <section class="section-shell blog-page section-padding">
    <PageHeader
      eyebrow="工程笔记"
      title="博客"
      description="记录学习、开发、思考与实践。"
    />

    <!-- 博客统计 -->
    <div v-if="stats.count" class="blog-stats reveal">
      <span class="blog-stats__item">共 {{ stats.count }} 篇文章</span>
      <span class="blog-stats__sep">·</span>
      <span class="blog-stats__item">最近更新:{{ stats.lastUpdate }}</span>
    </div>

    <!-- 工具栏:搜索 + 排序 -->
    <div class="blog-toolbar reveal">
      <div class="blog-search">
        <input
          v-model="keyword"
          type="search"
          class="blog-search__input"
          placeholder="搜索标题、标签、摘要或正文…"
          aria-label="搜索文章"
        />
      </div>
      <div class="blog-sort">
        <select v-model="sortBy" class="blog-sort__select" aria-label="排序方式">
          <option value="newest">最新发布</option>
          <option value="oldest">最早发布</option>
          <option value="reading">阅读时间</option>
          <option value="title">标题</option>
        </select>
      </div>
    </div>

    <!-- 分类筛选条:全部 + 各标签(带计数) -->
    <div v-if="tagStats.length" class="blog-tags reveal">
      <button
        class="blog-tag"
        :class="{ 'blog-tag--active': activeTag === '' }"
        type="button"
        @click="activeTag = ''"
      >
        全部
        <span class="blog-tag__count">{{ stats.count }}</span>
      </button>
      <button
        v-for="t in tagStats"
        :key="t.tag"
        class="blog-tag"
        :class="{ 'blog-tag--active': activeTag === t.tag }"
        type="button"
        @click="activeTag = activeTag === t.tag ? '' : t.tag"
      >
        {{ t.tag }}
        <span class="blog-tag__count">{{ t.count }}</span>
      </button>
    </div>

    <!-- 文章列表 -->
    <div v-if="filteredPosts.length" class="post-list">
      <RouterLink
        v-for="post in filteredPosts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="post-card reveal"
      >
        <div class="post-card__head">
          <h2 class="post-card__title">{{ post.title }}</h2>
          <span class="post-card__tag">{{ post.tag }}</span>
        </div>
        <p class="post-card__excerpt">{{ post.excerpt }}</p>
        <footer class="post-card__foot">
          <div class="post-card__meta">
            <time class="post-card__date">{{ formatDate(post.date) }}</time>
            <span class="post-card__dot">·</span>
            <span class="post-card__reading">{{ post.readingTime }} 分钟阅读</span>
          </div>
          <span class="post-card__more">
            阅读全文
            <span class="post-card__arrow">→</span>
          </span>
        </footer>
      </RouterLink>
    </div>

    <!-- 空状态 -->
    <div v-else class="blog-empty reveal">
      <p class="blog-empty__text">
        {{ keyword ? `没有匹配「${keyword}」的文章` : '该分类下暂无文章' }}
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import PageHeader from '@/components/common/PageHeader.vue'
import {
  posts,
  getBlogStats,
  getTagStats,
  searchPosts
} from '@/utils/posts'

// —— 统计 ——
const stats = getBlogStats()
const tagStats = getTagStats()

// —— 搜索/筛选/排序状态 ——
const keyword = ref('')
const activeTag = ref('')
const sortBy = ref('newest')

// —— 过滤 + 搜索 + 排序后的列表(全部前端计算,无请求) ——
const filteredPosts = computed(() => {
  let list = posts.slice()

  // 1. 关键词搜索:复用 searchPosts 拿到 slug 集合,然后过滤
  if (keyword.value.trim()) {
    const matchedSlugs = new Set(searchPosts(keyword.value))
    list = list.filter((p) => matchedSlugs.has(p.slug))
  }

  // 2. 标签筛选
  if (activeTag.value) {
    list = list.filter((p) => p.tag === activeTag.value)
  }

  // 3. 排序
  switch (sortBy.value) {
    case 'newest':
      list.sort((a, b) => new Date(b.date) - new Date(a.date))
      break
    case 'oldest':
      list.sort((a, b) => new Date(a.date) - new Date(b.date))
      break
    case 'reading':
      list.sort((a, b) => b.readingTime - a.readingTime)
      break
    case 'title':
      list.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'))
      break
  }

  return list
})

// 日期格式化:2026-07-09 → 2026.07
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const [year, month] = dateStr.split('-')
  return `${year}.${month}`
}
</script>

<style scoped>
.blog-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

/* —— 博客统计 —— */
.blog-stats {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  align-self: flex-start;
}

.blog-stats__sep {
  color: var(--color-muted);
}

/* —— 工具栏 —— */
.blog-toolbar {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.blog-search {
  flex: 1;
  min-width: 240px;
}

.blog-search__input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-heading);
  font-size: var(--text-base);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.blog-search__input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-soft);
}

.blog-search__input::placeholder {
  color: var(--color-muted);
}

.blog-sort__select {
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-heading);
  font-size: var(--text-base);
  cursor: pointer;
  transition: border-color var(--transition-base);
}

.blog-sort__select:focus {
  outline: none;
  border-color: var(--color-accent);
}

/* —— 标签筛选条 —— */
.blog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.blog-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  cursor: pointer;
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background var(--transition-fast);
}

.blog-tag:hover {
  color: var(--color-heading);
  border-color: var(--color-border-strong);
}

.blog-tag--active {
  color: #fff;
  background: var(--color-accent);
  border-color: var(--color-accent);
}

.blog-tag--active:hover {
  color: #fff;
}

.blog-tag__count {
  padding: 1px 6px;
  border-radius: 10px;
  background: var(--color-surface-muted);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
}

.blog-tag--active .blog-tag__count {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

/* —— 文章列表 —— */
.post-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-2);
}

.post-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base),
    transform var(--transition-base);
}

.post-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}

.post-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}

.post-card__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  line-height: 1.4;
  letter-spacing: -0.01em;
  transition: color var(--transition-base);
}

.post-card:hover .post-card__title {
  color: var(--color-accent);
}

.post-card__tag {
  flex-shrink: 0;
  padding: 3px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  letter-spacing: 0.04em;
}

.post-card__excerpt {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-base);
  line-height: 1.7;
}

.post-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-1);
}

.post-card__meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.post-card__date,
.post-card__reading {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.post-card__dot {
  color: var(--color-muted);
}

.post-card__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-accent);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
}

.post-card__arrow {
  transition: transform var(--transition-base);
}

.post-card:hover .post-card__arrow {
  transform: translateX(4px);
}

/* —— 空状态 —— */
.blog-empty {
  padding: var(--space-12);
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.blog-empty__text {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--text-base);
}

@media (max-width: 760px) {
  .post-card {
    padding: var(--space-5);
  }

  .blog-toolbar {
    flex-direction: column;
  }

  .blog-sort {
    width: 100%;
  }

  .blog-sort__select {
    width: 100%;
  }
}
</style>
