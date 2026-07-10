<template>
  <section class="home-page">
    <!-- ============ Hero(占满第一屏) ============ -->
    <section class="hero-section section-shell">
      <div class="hero">
        <!-- 左侧:个人介绍 -->
        <div class="hero__left hero-fade-up">
          <p class="hero__eyebrow">{{ siteConfig.headline }}</p>
          <h1 class="hero__title">{{ siteConfig.name }}</h1>
          <p class="hero__intro">{{ siteConfig.intro }}</p>
          <div class="hero__actions hero-fade-up-delay-2">
            <n-button
              type="primary"
              size="large"
              class="hero__btn-primary"
              @click="goProjects"
            >
              查看项目
              <template #icon>
                <n-icon :component="ArrowForwardOutline" />
              </template>
            </n-button>
            <n-button
              size="large"
              secondary
              class="hero__btn-secondary"
              @click="openGithub"
            >
              <template #icon>
                <n-icon :component="LogoGithub" />
              </template>
              GitHub
            </n-button>
          </div>
        </div>

        <!-- 右侧:Developer Profile -->
        <aside class="hero__right hero-fade-up-delay-1" aria-label="开发者信息面板">
          <div class="profile-card">
            <!-- 卡片头:头像 + 姓名 + 角色 + 访客计数 -->
            <header class="profile-card__header">
              <div class="profile-card__id">
                <div class="profile-card__avatar">Y</div>
                <div>
                  <p class="profile-card__name">{{ siteConfig.owner }}</p>
                  <p class="profile-card__role">{{ heroDashboard.role }}</p>
                </div>
              </div>
              <button
                class="profile-card__visitor"
                type="button"
                :disabled="hasCounted"
                :title="hasCounted ? '感谢你的来访' : '点我 +1'"
                @click="handleVisitorClick"
              >
                <span class="profile-card__visitor-dot"></span>
                <span class="profile-card__visitor-num">{{ visitorCount }}</span>
                <span class="profile-card__visitor-label">位访客</span>
              </button>
            </header>

            <!-- 一句简介 -->
            <p class="profile-card__bio">{{ heroDashboard.bio }}</p>

            <!-- Currently Building -->
            <section class="profile-card__section">
              <h4 class="profile-card__section-title">{{ heroDashboard.currentlyBuilding.label }}</h4>
              <ul class="profile-card__projects">
                <li
                  v-for="item in heroDashboard.currentlyBuilding.items"
                  :key="item.name"
                  class="profile-card__project"
                >
                  <span class="profile-card__project-name">{{ item.name }}</span>
                  <span class="profile-card__project-desc">{{ item.desc }}</span>
                </li>
              </ul>
            </section>

            <!-- Current Focus -->
            <section class="profile-card__section">
              <h4 class="profile-card__section-title">{{ heroDashboard.currentFocus.label }}</h4>
              <div class="profile-card__chips">
                <span
                  v-for="item in heroDashboard.currentFocus.items"
                  :key="item"
                  class="profile-card__chip"
                >{{ item }}</span>
              </div>
            </section>

            <!-- Latest Update -->
            <section class="profile-card__section">
              <h4 class="profile-card__section-title">{{ heroDashboard.latestUpdate.label }}</h4>
              <ul class="profile-card__updates">
                <li
                  v-for="item in heroDashboard.latestUpdate.items"
                  :key="item.text"
                  class="profile-card__update"
                >
                  <span class="profile-card__update-time">{{ item.time }}</span>
                  <span class="profile-card__update-text">{{ item.text }}</span>
                </li>
              </ul>
            </section>

            <!-- Tech Stack -->
            <section class="profile-card__section">
              <h4 class="profile-card__section-title">{{ heroDashboard.techStack.label }}</h4>
              <div class="profile-card__chips profile-card__chips--mono">
                <span
                  v-for="item in heroDashboard.techStack.items"
                  :key="item"
                  class="profile-card__chip profile-card__chip--mono"
                >{{ item }}</span>
              </div>
            </section>

            <!-- Last Updated -->
            <footer class="profile-card__footer">
              <span class="profile-card__footer-dot"></span>
              <span>{{ heroDashboard.lastUpdated }}</span>
            </footer>
          </div>
        </aside>
      </div>

      <!-- Scroll Indicator -->
      <button
        class="scroll-indicator"
        type="button"
        aria-label="向下滚动查看更多"
        @click="scrollToNext"
      >
        <span class="scroll-indicator__text">向下探索</span>
        <span class="scroll-indicator__arrow">↓</span>
      </button>
    </section>

    <!-- 精选项目占位锚点(供 scroll indicator 跳转) -->
    <div id="next-section" class="next-anchor"></div>

    <!-- ============ 精选项目 ============ -->
    <section class="block section-shell">
      <header class="block__head reveal">
        <div>
          <h2 class="block__title">精选项目</h2>
          <p class="block__desc">近期落地的代表作品,涵盖后端架构与 AI 应用</p>
        </div>
        <RouterLink to="/projects" class="block__more">
          全部项目
          <n-icon :component="ArrowForwardOutline" />
        </RouterLink>
      </header>
      <div class="featured-grid reveal">
        <RouterLink
          v-for="project in featuredProjects"
          :key="project.name"
          to="/projects"
          class="featured-card"
        >
          <div class="featured-card__top">
            <h3 class="featured-card__title">{{ project.name }}</h3>
            <p class="featured-card__desc">{{ project.desc }}</p>
          </div>
          <div class="featured-card__tags">
            <span
              v-for="tech in project.tech.slice(0, 4)"
              :key="tech"
              class="chip"
            >{{ tech }}</span>
          </div>
          <div class="featured-card__foot">
            <span class="featured-card__link">查看详情</span>
            <n-icon :component="ArrowForwardOutline" class="featured-card__icon" />
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- ============ 技术栈(分类) ============ -->
    <section class="block section-shell">
      <header class="block__head reveal">
        <div>
          <h2 class="block__title">技术栈</h2>
          <p class="block__desc">按方向归类,标注当前主要用途</p>
        </div>
      </header>
      <div class="tech-grid reveal">
        <div v-for="group in techGroups" :key="group.label" class="tech-group">
          <div class="tech-group__head">
            <span class="tech-group__icon">{{ group.icon }}</span>
            <div>
              <h3 class="tech-group__label">{{ group.label }}</h3>
              <p class="tech-group__hint">{{ group.hint }}</p>
            </div>
          </div>
          <div class="tech-group__tags">
            <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 最新博客 ============ -->
    <section class="block section-shell">
      <header class="block__head reveal">
        <div>
          <h2 class="block__title">最新博客</h2>
          <p class="block__desc">最近的写作与思考</p>
        </div>
        <RouterLink to="/blog" class="block__more">
          查看全部
          <n-icon :component="ArrowForwardOutline" />
        </RouterLink>
      </header>
      <div class="blog-list reveal">
        <RouterLink
          v-for="post in latestPosts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="blog-item"
        >
          <span class="blog-item__date">{{ formatPostDate(post.date) }}</span>
          <span class="blog-item__title">{{ post.title }}</span>
          <span class="blog-item__tag">{{ post.tag }}</span>
          <n-icon :component="ArrowForwardOutline" class="blog-item__icon" />
        </RouterLink>
      </div>
    </section>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowForwardOutline, LogoGithub } from '@vicons/ionicons5'
import { siteConfig } from '@/config/site'
import { heroDashboard } from '@/config/hero'
import { projects } from '@/config/projects'
import { getLatestPosts } from '@/utils/posts'

const router = useRouter()
const goProjects = () => router.push('/projects')

// 跳转到 GitHub 主页(新标签页)
const openGithub = () => {
  window.open(siteConfig.github, '_blank', 'noopener,noreferrer')
}

// 滚动到精选项目模块
const scrollToNext = () => {
  const el = document.getElementById('next-section')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// 精选项目:取 featured 且 visible 的前 3 个(统一数据源,与 Projects 页面一致)
const featuredProjects = projects
  .filter((p) => p.featured && p.visible)
  .slice(0, 3)

// 最新博客:从 Markdown 文章读取,取前 4 篇
const latestPosts = getLatestPosts(4)

// 日期格式化:2026-07-09 → 2026.07(与首页 UI 风格保持一致)
const formatPostDate = (dateStr) => {
  if (!dateStr) return ''
  const [year, month] = dateStr.split('-')
  return `${year}.${month}`
}

// 技术栈分类
const techGroups = [
  {
    label: '后端',
    icon: 'B',
    hint: '业务核心,服务端主力',
    items: ['Java', 'SpringBoot', 'SpringCloud', 'RabbitMQ']
  },
  {
    label: '数据存储',
    icon: 'D',
    hint: '缓存、关系库与图数据库',
    items: ['Redis', 'MySQL', 'Neo4j', 'Seata']
  },
  {
    label: 'AI 应用',
    icon: 'A',
    hint: '检索增强与知识库构建',
    items: ['RAG', 'RagFlow', '百炼大模型', '向量检索']
  },
  {
    label: '前端',
    icon: 'F',
    hint: '个人门户与 Demo 工程化',
    items: ['Vue3', 'Vite', 'Naive UI', 'Vue Router']
  }
]

/* —— 访客计数器 ——
 * 规则:
 *   1. 进入页面时读取 localStorage 中的累计访客数
 *   2. 访客可手动点击按钮 +1(每位访客本次会话仅可点一次)
 *   3. 若访客未点击就关闭页面,在 beforeunload 时自动 +1
 *   4. 使用 sessionStorage 标记本次会话是否已计数,避免刷新重复 +1
 */
const VISITOR_KEY = 'yangzf_visitor_count'
const SESSION_KEY = 'yangzf_visitor_counted'

const visitorCount = ref(0)
const hasCounted = ref(false)

const readCount = () => {
  const raw = localStorage.getItem(VISITOR_KEY)
  const num = raw ? parseInt(raw, 10) : 0
  return Number.isFinite(num) ? num : 0
}

const writeCount = (num) => {
  localStorage.setItem(VISITOR_KEY, String(num))
}

// 点击 +1(每位访客本次会话仅一次)
const handleVisitorClick = () => {
  if (hasCounted.value) return
  visitorCount.value += 1
  writeCount(visitorCount.value)
  hasCounted.value = true
  sessionStorage.setItem(SESSION_KEY, '1')
}

// 关闭前自动 +1(仅当本次会话尚未计数)
const handleBeforeUnload = () => {
  if (hasCounted.value) return
  const next = readCount() + 1
  writeCount(next)
}

onMounted(() => {
  visitorCount.value = readCount()
  // 若本次会话已计数(例如刷新页面),恢复标记
  if (sessionStorage.getItem(SESSION_KEY) === '1') {
    hasCounted.value = true
  }
  window.addEventListener('beforeunload', handleBeforeUnload)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
})
</script>

<style scoped>
/* ============================================================
   首页整体节奏
   - Hero 留白稍大
   - 其余模块紧凑
   - 全局 cursor 规范
   ============================================================ */
.home-page {
  display: flex;
  flex-direction: column;
  padding-bottom: var(--space-20);
  cursor: default;
}

.home-page a,
.home-page button {
  cursor: pointer;
}

/* ============ Hero(占满第一屏) ============ */
.hero-section {
  position: relative;
  min-height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: var(--space-12);
  padding-bottom: var(--space-12);
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 56px;
  width: 100%;
}

.hero__left {
  flex: 0 0 45%;
  max-width: 45%;
}

.hero__right {
  flex: 0 0 55%;
  max-width: 55%;
  display: flex;
  justify-content: flex-end;
}

/* —— 左侧 —— */
.hero__eyebrow {
  margin: 0 0 var(--space-4);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  letter-spacing: 0.02em;
}

.hero__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-4xl);
  font-weight: var(--weight-semibold);
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.hero__intro {
  margin: var(--space-5) 0 0;
  color: var(--color-secondary);
  font-size: var(--text-lg);
  line-height: 1.7;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.hero__btn-primary,
.hero__btn-secondary {
  cursor: pointer;
  transition:
    color var(--transition-base),
    background var(--transition-base),
    border-color var(--transition-base),
    opacity var(--transition-base);
}

.hero__btn-primary:hover {
  opacity: 0.9;
}

.hero__btn-secondary:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

/* —— Hero 底部 divider(自然过渡到下一模块) —— */
.hero-section::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    var(--color-border) 20%,
    var(--color-border) 80%,
    transparent
  );
}

/* —— Scroll Indicator —— */
.scroll-indicator {
  position: absolute;
  left: 50%;
  bottom: var(--space-5);
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border: none;
  background: transparent;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.04em;
  transition: color var(--transition-base);
}

.scroll-indicator:hover {
  color: var(--color-accent);
}

.scroll-indicator__arrow {
  font-size: var(--text-md);
  animation: scroll-bounce 2s ease-in-out infinite;
}

@keyframes scroll-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(10px); }
}

/* —— Fade Up 入场动画 —— */
.hero-fade-up,
.hero-fade-up-delay-1,
.hero-fade-up-delay-2 {
  opacity: 0;
  transform: translateY(16px);
  animation: hero-fade-up 500ms ease forwards;
}

.hero-fade-up-delay-1 {
  animation-delay: 100ms;
}

.hero-fade-up-delay-2 {
  animation-delay: 200ms;
}

@keyframes hero-fade-up {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* —— 下一模块锚点 —— */
.next-anchor {
  position: relative;
  top: -1px;
  height: 0;
  overflow: hidden;
}

/* —— 右侧开发者展示卡 —— */
.profile-card {
  width: 100%;
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

/* 卡片头:头像 + 姓名 + 角色 + 访客 */
.profile-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.profile-card__id {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}

.profile-card__avatar {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
}

.profile-card__name {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
}

.profile-card__role {
  margin: 2px 0 0;
  color: var(--color-secondary);
  font-size: var(--text-xs);
  line-height: 1.4;
}

/* 访客计数按钮 */
.profile-card__visitor {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  white-space: nowrap;
  transition:
    color var(--transition-base),
    border-color var(--transition-base),
    background var(--transition-base);
}

.profile-card__visitor:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.profile-card__visitor:disabled {
  cursor: default;
  opacity: 0.85;
}

.profile-card__visitor:disabled:hover {
  color: var(--color-secondary);
  border-color: var(--color-border);
  background: var(--color-surface-muted);
}

.profile-card__visitor-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15);
}

.profile-card__visitor-num {
  color: var(--color-heading);
  font-weight: var(--weight-semibold);
}

.profile-card__visitor-label {
  color: var(--color-muted);
}

/* Section 通用 */
.profile-card__section {
  padding-top: var(--space-5);
}

.profile-card__section + .profile-card__section {
  border-top: 1px solid var(--color-border);
}

.profile-card__section-title {
  margin: 0 0 var(--space-3);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* 当前项目 */
.profile-card__projects {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-card__project {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.profile-card__project-name {
  color: var(--color-heading);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
}

.profile-card__project-desc {
  color: var(--color-secondary);
  font-size: var(--text-xs);
  line-height: 1.5;
}

/* 研究方向 chips */
.profile-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.profile-card__chip {
  padding: 4px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
}

/* 近期动态 */
.profile-card__updates {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-card__update {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: var(--space-3);
  align-items: baseline;
}

.profile-card__update-time {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.profile-card__update-text {
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: 1.5;
}

/* 卡片简介 */
.profile-card__bio {
  margin: var(--space-4) 0 0;
  padding-bottom: var(--space-4);
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
  border-bottom: 1px solid var(--color-border);
}

/* Mono 样式 chips(技术栈专用) */
.profile-card__chip--mono {
  font-family: var(--font-mono);
  background: var(--color-surface);
  color: var(--color-secondary);
}

/* 卡片底部 Last Updated */
.profile-card__footer {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.profile-card__footer-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-muted);
}

/* ============ Block 通用 ============ */
.block {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-top: var(--space-16);
}

/* 第一个 block(精选项目)与 Hero 之间留更大间距 */
.block:first-of-type {
  margin-top: var(--space-20);
}

.block__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
}

.block__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

.block__desc {
  margin: var(--space-1) 0 0;
  color: var(--color-secondary);
  font-size: var(--text-base);
}

.block__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  transition: color var(--transition-base);
}

.block__more:hover {
  color: var(--color-accent);
}

.block__more :deep(.n-icon) {
  font-size: 14px;
  transition: transform var(--transition-base);
}

.block__more:hover :deep(.n-icon) {
  transform: translateX(2px);
}

/* ============ 精选项目 ============ */
.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.featured-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.featured-card:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-hover);
}

.featured-card__top {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.featured-card__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  transition: color var(--transition-base);
}

.featured-card:hover .featured-card__title {
  color: var(--color-accent);
}

.featured-card__desc {
  margin: 0;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
}

.featured-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: auto;
}

.featured-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.featured-card__link {
  color: var(--color-secondary);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  transition: color var(--transition-base);
}

.featured-card:hover .featured-card__link {
  color: var(--color-accent);
}

.featured-card__icon {
  color: var(--color-muted);
  font-size: 14px;
  transition:
    color var(--transition-base),
    transform var(--transition-base);
}

.featured-card:hover .featured-card__icon {
  color: var(--color-accent);
  transform: translateX(2px);
}

/* ============ 通用 chip ============ */
.chip {
  padding: 3px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  line-height: 1.4;
}

/* ============ 技术栈分类 ============ */
.tech-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.tech-group {
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition: border-color var(--transition-base);
}

.tech-group:hover {
  border-color: var(--color-border-strong);
}

.tech-group__head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.tech-group__icon {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
}

.tech-group__label {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
}

.tech-group__hint {
  margin: 2px 0 0;
  color: var(--color-muted);
  font-size: var(--text-xs);
}

.tech-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

/* ============ 最新博客 ============ */
.blog-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-surface);
}

.blog-item {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto 16px;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-base);
}

.blog-item:last-child {
  border-bottom: none;
}

.blog-item:hover {
  background: var(--color-surface-muted);
}

.blog-item__date {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.blog-item__title {
  color: var(--color-text);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  transition: color var(--transition-base);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.blog-item:hover .blog-item__title {
  color: var(--color-accent);
}

.blog-item__tag {
  padding: 2px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-muted);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
}

.blog-item__icon {
  color: var(--color-muted);
  font-size: 14px;
  transition:
    color var(--transition-base),
    transform var(--transition-base);
}

.blog-item:hover .blog-item__icon {
  color: var(--color-accent);
  transform: translateX(2px);
}

/* ============ 响应式 ============ */
@media (max-width: 960px) {
  .hero {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-8);
  }

  .hero__left,
  .hero__right {
    flex: 0 0 100%;
    max-width: 100%;
  }

  .hero__right {
    justify-content: stretch;
  }

  .featured-grid,
  .tech-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .hero-section {
    min-height: auto;
    padding-top: var(--space-8);
    padding-bottom: var(--space-12);
  }

  .hero__title {
    font-size: var(--text-3xl);
  }

  .hero__intro {
    font-size: var(--text-md);
  }

  .profile-card {
    padding: var(--space-5);
  }

  .scroll-indicator {
    bottom: var(--space-2);
  }

  .featured-grid,
  .tech-grid {
    grid-template-columns: 1fr;
  }

  .blog-item {
    grid-template-columns: 56px minmax(0, 1fr) 16px;
  }

  .blog-item__tag {
    display: none;
  }

  .block__head {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }
}
</style>
