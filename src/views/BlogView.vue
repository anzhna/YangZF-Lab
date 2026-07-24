<template>
  <section class="section-shell blog-page">
    <!-- 顶部:标题 + 简介(紧凑) -->
    <header class="blog-head">
      <h1 class="blog-head__title">{{ blogConfig.index.title }}</h1>
      <p class="blog-head__desc">{{ blogConfig.index.subtitle }}</p>
    </header>

    <!-- 分类导航:横向 tag(动态,不含"全部") -->
    <nav v-if="categories.length" class="blog-cats" aria-label="文章分类">
      <button
        v-for="cat in categories"
        :key="cat.name"
        type="button"
        class="blog-cat"
        :class="{ 'blog-cat--active': activeCategory === cat.name }"
        @click="toggleCategory(cat.name)"
      >
        {{ cat.name }}
        <span class="blog-cat__count">{{ cat.count }}</span>
      </button>
    </nav>

    <!-- 当前筛选状态(一行文字) -->
    <div class="blog-status">
      <span v-if="activeCategory">
        分类:{{ activeCategory }} · {{ displayPosts.length }} 篇
      </span>
      <span v-else>最新 {{ displayPosts.length }} 篇</span>
    </div>

    <!-- 文章列表:紧凑(分割线,无卡片) -->
    <div v-if="displayPosts.length" class="blog-list">
      <RouterLink
        v-for="post in displayPosts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="blog-post"
      >
        <h2 class="blog-post__title">{{ post.title }}</h2>
        <p class="blog-post__excerpt">{{ post.excerpt }}</p>
        <div class="blog-post__meta">
          <span class="blog-post__tag">{{ post.category }}</span>
          <span class="blog-post__dot">·</span>
          <time>{{ formatDate(post.date) }}</time>
        </div>
      </RouterLink>
    </div>

    <!-- 空状态 -->
    <div v-else class="blog-empty">
      <p>{{ blogConfig.index.emptyText }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { blogConfig } from '@/config/blog'
import { getCategories, getPostsByCategory, posts as allPosts } from '@/utils/posts'

const categories = getCategories()

// 当前激活分类:null = 默认(最新 N 篇)
const activeCategory = ref(null)

// 点击分类 tag:再次点击同一分类 = 取消,回到默认
const toggleCategory = (name) => {
  activeCategory.value = activeCategory.value === name ? null : name
}

// 展示文章:默认最新 N 篇,选中分类时显示该分类全部(按日期倒序)
const displayPosts = computed(() => {
  if (activeCategory.value) {
    return getPostsByCategory(activeCategory.value)
  }
  return allPosts.slice(0, blogConfig.index.latestCount)
})

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const [year, month] = dateStr.split('-')
  return `${year}.${month}`
}
</script>

<style scoped>
/* 覆盖全局 section-padding:Blog 页面更紧凑 */
.blog-page {
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
  padding-top: var(--space-10);
  padding-bottom: var(--space-12);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

/* —— 顶部标题 —— */
.blog-head {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-bottom: var(--space-3);
}

.blog-head__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-3xl);
  font-weight: var(--weight-semibold);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.blog-head__desc {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
}

/* —— 分类导航:横向 tag —— */
.blog-cats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.blog-cat {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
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

.blog-cat:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

.blog-cat__count {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.blog-cat--active {
  color: #fff;
  background: var(--color-accent);
  border-color: var(--color-accent);
}

.blog-cat--active .blog-cat__count {
  color: rgba(255, 255, 255, 0.85);
}

/* —— 状态行 —— */
.blog-status {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
}

/* —— 文章列表(紧凑,分割线) —— */
.blog-list {
  display: flex;
  flex-direction: column;
}

.blog-post {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border);
}

.blog-post:last-child {
  border-bottom: none;
}

.blog-post:hover .blog-post__title {
  color: var(--color-accent);
}

.blog-post__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  line-height: 1.4;
  letter-spacing: -0.005em;
  transition: color var(--transition-fast);
}

.blog-post__excerpt {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.blog-post__meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.blog-post__tag {
  color: var(--color-accent);
}

.blog-post__dot {
  opacity: 0.5;
}

/* —— 空状态 —— */
.blog-empty {
  padding: var(--space-8);
  text-align: center;
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.blog-empty p {
  margin: 0;
}

@media (max-width: 760px) {
  .blog-page {
    padding-top: var(--space-8);
  }
}
</style>
