<template>
  <section class="section-shell archive-page section-padding">
    <PageHeader
      eyebrow="时间线"
      title="归档"
      description="按时间整理的全部文章。"
    />

    <!-- 统计 -->
    <div v-if="stats.count" class="archive-stats reveal">
      <span class="archive-stats__item">共 {{ stats.count }} 篇文章</span>
      <span class="archive-stats__sep">·</span>
      <span class="archive-stats__item">{{ archive.length }} 个年份</span>
    </div>

    <!-- 年份 → 月份 → 文章 -->
    <div v-if="archive.length" class="archive-list">
      <section
        v-for="yearGroup in archive"
        :key="yearGroup.year"
        class="archive-year reveal"
      >
        <h2 class="archive-year__title">
          {{ yearGroup.year }}
          <span class="archive-year__count">{{ yearPostsCount(yearGroup) }} 篇</span>
        </h2>

        <div class="archive-year__body">
          <section
            v-for="monthGroup in yearGroup.months"
            :key="monthGroup.month"
            class="archive-month"
          >
            <h3 class="archive-month__title">
              {{ parseInt(monthGroup.month, 10) }} 月
              <span class="archive-month__count">{{ monthGroup.posts.length }}</span>
            </h3>
            <ul class="archive-month__list">
              <li v-for="post in monthGroup.posts" :key="post.slug">
                <RouterLink :to="`/blog/${post.slug}`" class="archive-item">
                  <span class="archive-item__day">{{ getDay(post.date) }}</span>
                  <span class="archive-item__title">{{ post.title }}</span>
                  <span v-if="post.tag" class="archive-item__tag">{{ post.tag }}</span>
                </RouterLink>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </div>

    <!-- 空状态 -->
    <div v-else class="archive-empty reveal">
      <p class="archive-empty__text">还没有文章,敬请期待。</p>
    </div>
  </section>
</template>

<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
import { getArchive, getBlogStats } from '@/utils/posts'

const archive = getArchive()
const stats = getBlogStats()

// 年份总文章数
const yearPostsCount = (yearGroup) =>
  yearGroup.months.reduce((sum, m) => sum + m.posts.length, 0)

// 从 2026-07-09 取 day
const getDay = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.split('-')[2] || ''
}
</script>

<style scoped>
.archive-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

/* —— 统计 —— */
.archive-stats {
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

.archive-stats__sep {
  color: var(--color-muted);
}

/* —— 年份 —— */
.archive-year {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.archive-year__title {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin: 0;
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-heading);
  font-size: var(--text-2xl);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

.archive-year__count {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-regular);
}

.archive-year__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  padding-left: var(--space-2);
}

/* —— 月份 —— */
.archive-month {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.archive-month__title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-lg);
  font-weight: var(--weight-medium);
}

.archive-month__count {
  padding: 1px 8px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface-muted);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.archive-month__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

/* —— 文章条目 —— */
.archive-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  transition:
    background var(--transition-fast),
    color var(--transition-fast);
}

.archive-item:hover {
  background: var(--color-surface-muted);
}

.archive-item__day {
  flex-shrink: 0;
  width: 24px;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  text-align: right;
}

.archive-item__title {
  flex: 1;
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  line-height: 1.5;
  transition: color var(--transition-base);
}

.archive-item:hover .archive-item__title {
  color: var(--color-accent);
}

.archive-item__tag {
  flex-shrink: 0;
  padding: 2px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  letter-spacing: 0.04em;
}

/* —— 空状态 —— */
.archive-empty {
  padding: var(--space-12);
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.archive-empty__text {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--text-base);
}

@media (max-width: 760px) {
  .archive-item {
    flex-wrap: wrap;
  }
}
</style>
