<template>
  <section class="section-shell cat-page section-padding">
    <!-- 返回链接(紧凑) -->
    <RouterLink to="/blog" class="cat-back reveal">
      <span class="cat-back__arrow">←</span>
      {{ blogConfig.category.backLink }}
    </RouterLink>

    <!-- 头部:紧凑,分类名 + 文章数一行 -->
    <header class="cat-head reveal">
      <h1 class="cat-head__title">{{ displayCategory }}</h1>
      <span class="cat-head__count">{{ categoryPosts.length }} {{ blogConfig.category.countSuffix }}</span>
    </header>

    <!-- 工具栏:搜索 + 排序(紧凑) -->
    <div class="cat-toolbar reveal">
      <div class="cat-search">
        <input
          v-model="keyword"
          type="search"
          class="cat-search__input"
          :placeholder="blogConfig.category.searchPlaceholder"
          :aria-label="blogConfig.category.searchLabel"
        />
      </div>
      <select v-model="sortBy" class="cat-sort__select" :aria-label="blogConfig.category.sortLabel">
        <option
          v-for="opt in blogConfig.category.sortOptions"
          :key="opt.value"
          :value="opt.value"
        >{{ opt.label }}</option>
      </select>
    </div>

    <!-- 文章列表:紧凑列表(分割线,无卡片) -->
    <div v-if="pagedPosts.length" class="cat-list">
      <RouterLink
        v-for="post in pagedPosts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="cat-post"
      >
        <h2 class="cat-post__title">{{ post.title }}</h2>
        <p class="cat-post__excerpt">{{ post.excerpt }}</p>
        <div class="cat-post__meta">
          <span class="cat-post__tag">{{ post.tag }}</span>
          <span class="cat-post__dot">·</span>
          <time>{{ formatDate(post.date) }}</time>
          <span class="cat-post__dot">·</span>
          <span>{{ post.readingTime }} 分钟</span>
        </div>
      </RouterLink>
    </div>

    <!-- 空状态 -->
    <div v-else class="cat-empty reveal">
      <p>{{ keyword ? blogConfig.category.emptySearch(keyword) : blogConfig.category.emptyText }}</p>
    </div>

    <!-- 分页 -->
    <nav v-if="totalPages > 1" class="cat-pagination">
      <button
        class="cat-pagination__btn"
        type="button"
        :disabled="page === 1"
        @click="page--"
      >{{ blogConfig.category.prevPage }}</button>

      <button
        v-for="p in pageNumbers"
        :key="p"
        class="cat-pagination__btn"
        :class="{ 'cat-pagination__btn--active': p === page }"
        type="button"
        @click="page = p"
      >{{ p }}</button>

      <button
        class="cat-pagination__btn"
        type="button"
        :disabled="page === totalPages"
        @click="page++"
      >{{ blogConfig.category.nextPage }}</button>
    </nav>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { blogConfig } from '@/config/blog'
import { getPostsByCategory, posts as allPosts } from '@/utils/posts'

const route = useRoute()

// 当前分类(支持多级路径,但分类只取一级目录名)
const category = computed(() => decodeURIComponent(route.params.category))

// 显示名称:all → 全部文章
const displayCategory = computed(() =>
  category.value === 'all' ? blogConfig.category.allLabel : category.value
)

// 该分类下全部文章(all 是特殊值,返回全部)
const categoryPosts = computed(() =>
  category.value === 'all' ? allPosts : getPostsByCategory(category.value)
)

// —— 搜索 / 排序 / 分页状态 ——
const keyword = ref('')
const sortBy = ref('newest')
const page = ref(1)
const PAGE_SIZE = 10

// 路由切换时重置状态
watch(
  () => route.params.category,
  () => {
    keyword.value = ''
    sortBy.value = 'newest'
    page.value = 1
  }
)

// 过滤 + 排序后的列表
const filteredPosts = computed(() => {
  let list = categoryPosts.value.slice()

  // 搜索
  if (keyword.value.trim()) {
    const kw = keyword.value.toLowerCase().trim()
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.tag.toLowerCase().includes(kw) ||
        p.excerpt.toLowerCase().includes(kw) ||
        p._searchable.includes(kw)
    )
  }

  // 排序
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

// 分页计算
const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredPosts.value.length / PAGE_SIZE))
)

const pagedPosts = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE
  return filteredPosts.value.slice(start, start + PAGE_SIZE)
})

// 分页页码
const pageNumbers = computed(() => {
  const arr = []
  for (let i = 1; i <= totalPages.value; i++) arr.push(i)
  return arr
})

// 搜索或排序变化时回到第一页
watch([keyword, sortBy], () => {
  page.value = 1
})

// 日期格式化
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const [year, month] = dateStr.split('-')
  return `${year}.${month}`
}
</script>

<style scoped>
.cat-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

/* —— 返回链接(紧凑) —— */
.cat-back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  align-self: flex-start;
  color: var(--color-muted);
  font-size: var(--text-sm);
  transition: color var(--transition-fast);
}

.cat-back:hover {
  color: var(--color-accent);
}

.cat-back__arrow {
  transition: transform var(--transition-fast);
}

.cat-back:hover .cat-back__arrow {
  transform: translateX(-2px);
}

/* —— 头部:分类名 + 文章数(一行,紧凑) —— */
.cat-head {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.cat-head__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-2xl);
  font-weight: var(--weight-semibold);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.cat-head__count {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

/* —— 工具栏(紧凑) —— */
.cat-toolbar {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.cat-search {
  flex: 1;
  min-width: 200px;
}

.cat-search__input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-heading);
  font-size: var(--text-sm);
  transition: border-color var(--transition-fast);
}

.cat-search__input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.cat-search__input::placeholder {
  color: var(--color-muted);
}

.cat-sort__select {
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-heading);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: border-color var(--transition-fast);
}

.cat-sort__select:focus {
  outline: none;
  border-color: var(--color-accent);
}

/* —— 紧凑文章列表(分割线,无卡片) —— */
.cat-list {
  display: flex;
  flex-direction: column;
}

.cat-post {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border);
}

.cat-post:first-child {
  padding-top: 0;
}

.cat-post:last-child {
  border-bottom: none;
}

.cat-post:hover .cat-post__title {
  color: var(--color-accent);
}

.cat-post__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  line-height: 1.4;
  letter-spacing: -0.005em;
  transition: color var(--transition-fast);
}

.cat-post__excerpt {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cat-post__meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.cat-post__tag {
  color: var(--color-accent);
}

.cat-post__dot {
  opacity: 0.5;
}

/* —— 空状态 —— */
.cat-empty {
  padding: var(--space-8);
  text-align: center;
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.cat-empty p {
  margin: 0;
}

/* —— 分页(紧凑) —— */
.cat-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.cat-pagination__btn {
  min-width: 32px;
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background var(--transition-fast);
}

.cat-pagination__btn:hover:not(:disabled):not(.cat-pagination__btn--active) {
  color: var(--color-heading);
  border-color: var(--color-border-strong);
}

.cat-pagination__btn--active {
  color: #fff;
  background: var(--color-accent);
  border-color: var(--color-accent);
}

.cat-pagination__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 760px) {
  .cat-head {
    flex-direction: column;
    gap: var(--space-1);
    align-items: flex-start;
  }

  .cat-head__title {
    font-size: var(--text-xl);
  }

  .cat-toolbar {
    flex-direction: column;
  }

  .cat-sort__select {
    width: 100%;
  }

  .cat-pagination {
    flex-wrap: wrap;
  }
}
</style>
