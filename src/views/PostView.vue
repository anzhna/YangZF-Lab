<template>
  <div class="post-page-root">
    <article v-if="meta" class="post-page section-shell section-padding">
    <!-- 返回链接 -->
    <a href="/" class="post-page__back" @click.prevent="goToHome">
      <span class="post-page__back-arrow">←</span>
      {{ blogConfig.post.backLink }}
    </a>

    <!-- 文章头部 -->
    <header class="post-page__head">
      <h1 class="post-page__title">{{ meta.title }}</h1>
      <div class="post-page__meta">
        <time class="post-page__date">{{ meta.date }}</time>
        <span v-if="meta.tag" class="post-page__tag">{{ meta.tag }}</span>
        <span class="post-page__reading">{{ meta.readingTime }} {{ blogConfig.post.readingSuffix }}</span>
      </div>
    </header>

    <!-- 正文 + 右侧 TOC(桌面端) -->
    <div class="post-page__body">
      <!-- 加载状态 -->
      <div v-if="loading" class="post-page__loading">{{ blogConfig.post.loadingText }}</div>

      <!-- Markdown 正文 -->
      <div
        v-else
        class="post-content"
        ref="contentRef"
        v-html="postContent?.html"
      ></div>

      <!-- 右侧目录(仅桌面端显示) -->
      <aside v-if="toc.length && !loading" class="post-toc" aria-label="文章目录">
        <p class="post-toc__title">{{ blogConfig.post.tocTitle }}</p>
        <nav class="post-toc__nav">
          <a
            v-for="item in toc"
            :key="item.id"
            :href="`#${item.id}`"
            class="post-toc__link"
            :class="{ 'post-toc__link--sub': item.level === 3 }"
            @click.prevent="scrollToHeading(item.id)"
          >{{ item.text }}</a>
        </nav>
      </aside>
    </div>

    <!-- 上一篇 / 下一篇 -->
    <nav v-if="!loading && (adjacent.prev || adjacent.next)" class="post-nav">
      <RouterLink
        v-if="adjacent.prev"
        :to="`/blog/${adjacent.prev.slug}`"
        class="post-nav__item post-nav__item--prev"
      >
        <span class="post-nav__label">{{ blogConfig.post.prevLabel }}</span>
        <span class="post-nav__title">{{ adjacent.prev.title }}</span>
      </RouterLink>
      <span v-else class="post-nav__item post-nav__item--placeholder"></span>

      <RouterLink
        v-if="adjacent.next"
        :to="`/blog/${adjacent.next.slug}`"
        class="post-nav__item post-nav__item--next"
      >
        <span class="post-nav__label">{{ blogConfig.post.nextLabel }}</span>
        <span class="post-nav__title">{{ adjacent.next.title }}</span>
      </RouterLink>
      <span v-else class="post-nav__item post-nav__item--placeholder"></span>
    </nav>

    <!-- 相关文章推荐:同标签,最多 3 篇 -->
    <section v-if="!loading && relatedPosts.length" class="post-related">
      <h3 class="post-related__title">{{ blogConfig.post.relatedTitle }}</h3>
      <div class="post-related__grid">
        <RouterLink
          v-for="post in relatedPosts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="post-related__card"
        >
          <span class="post-related__tag">{{ post.tag }}</span>
          <span class="post-related__name">{{ post.title }}</span>
          <span class="post-related__meta">{{ post.date }} · {{ post.readingTime }} 分钟</span>
        </RouterLink>
      </div>
    </section>
  </article>

  <!-- 文章不存在时的兜底 -->
  <section v-else class="section-shell section-padding post-page__not-found-wrap">
    <p class="post-page__not-found">{{ blogConfig.post.notFoundText }}</p>
    <a href="/" class="post-page__back" @click.prevent="goToHome">
      <span class="post-page__back-arrow">←</span>
      {{ blogConfig.post.backLink }}
    </a>
  </section>

  <!-- 返回顶部按钮 -->
  <Transition name="fade">
    <button
      v-if="showBackToTop"
      class="back-to-top"
      type="button"
      aria-label="返回顶部"
      @click="scrollToTop"
    >
      <span class="back-to-top__arrow">↑</span>
    </button>
  </Transition>
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { blogConfig } from '@/config/blog'
import {
  getPostBySlug,
  loadPostContent,
  getAdjacentPosts,
  getRelatedPosts
} from '@/utils/posts'

const route = useRoute()
const router = useRouter()

// —— 返回主页:统一用 router.push,避免 router.go(-1) 在直接访问/刷新时无历史记录 ——
const goToHome = () => {
  router.push('/')
}

// vue-router 的 :slug(.*)* 会把多级路径解析成数组,这里统一拍平成字符串
const slug = computed(() => {
  const s = route.params.slug
  return Array.isArray(s) ? s.join('/') : s
})

// —— 文章元数据(同步,轻量,来自列表) ——
const meta = computed(() => getPostBySlug(slug.value))

// —— 文章完整内容(异步按需加载) ——
const postContent = ref(null)
const loading = ref(true)
const contentRef = ref(null)

// —— 上一篇/下一篇 ——
const adjacent = computed(() => {
  if (!meta.value) return { prev: null, next: null }
  return getAdjacentPosts(meta.value.slug)
})

// —— 相关文章推荐:同标签,最多 3 篇 ——
const relatedPosts = computed(() => {
  if (!meta.value) return []
  return getRelatedPosts(meta.value.slug, 3)
})

// —— TOC 目录 ——
const toc = ref([])

// —— 返回顶部 ——
const showBackToTop = ref(false)

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 600
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// —— 平滑滚动到标题 ——
const scrollToHeading = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
}

// —— 从渲染后的 HTML 提取 h2/h3 生成 TOC ——
const extractToc = (html) => {
  if (!html) return []
  const result = []
  const regex = /<h([23])[^>]*>(.*?)<\/h\1>/g
  let match
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10)
    const text = match[2].replace(/<[^>]+>/g, '')
    const idMatch = match[0].match(/id="([^"]+)"/)
    const id = idMatch ? idMatch[1] : text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    result.push({ id, text, level })
  }
  return result
}

// —— SEO:动态设置 title / description / OpenGraph ——
const setSeo = (post) => {
  if (!post) {
    document.title = '文章不存在 - YangZF Lab'
    return
  }
  document.title = `${post.title} - YangZF Lab`
  setMetaTag('description', post.excerpt || post.title)
  setMetaProperty('og:title', `${post.title} - YangZF Lab`)
  setMetaProperty('og:description', post.excerpt || post.title)
  setMetaProperty('og:type', 'article')
}

const setMetaTag = (name, content) => {
  let el = document.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const setMetaProperty = (property, content) => {
  let el = document.querySelector(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// —— 给代码块添加复制按钮 ——
const addCopyButtons = () => {
  const root = contentRef.value
  if (!root) return
  root.querySelectorAll('pre').forEach((pre) => {
    // 避免重复添加
    if (pre.querySelector('.code-copy')) return
    const btn = document.createElement('button')
    btn.className = 'code-copy'
    btn.type = 'button'
    btn.setAttribute('aria-label', '复制代码')
    btn.textContent = '复制'
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')
      const text = code ? code.innerText : pre.innerText
      try {
        await navigator.clipboard.writeText(text)
        btn.textContent = '已复制'
        btn.classList.add('code-copy--done')
        setTimeout(() => {
          btn.textContent = '复制'
          btn.classList.remove('code-copy--done')
        }, 1600)
      } catch (e) {
        btn.textContent = '复制失败'
        setTimeout(() => (btn.textContent = '复制'), 1600)
      }
    })
    // 让 pre 作为相对定位容器,按钮绝对定位到右上角
    pre.style.position = 'relative'
    pre.appendChild(btn)
  })
}

// —— 加载文章内容(异步) ——
const loadPost = async (slug) => {
  loading.value = true
  postContent.value = null
  toc.value = []
  // 滚动到顶部
  window.scrollTo({ top: 0 })

  if (!meta.value) {
    setSeo(null)
    loading.value = false
    return
  }

  setSeo(meta.value)
  const content = await loadPostContent(slug)
  postContent.value = content
  toc.value = extractToc(content?.html || '')

  await nextTick()
  addCopyButtons()
  loading.value = false
}

// 监听路由 slug 变化,重新加载
watch(
  slug,
  (s) => {
    if (s) loadPost(s)
  },
  { immediate: true }
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.post-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

/* —— 返回链接 —— */
.post-page__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  transition: color var(--transition-base);
}

.post-page__back:hover {
  color: var(--color-accent);
}

.post-page__back-arrow {
  transition: transform var(--transition-base);
}

.post-page__back:hover .post-page__back-arrow {
  transform: translateX(-2px);
}

/* —— 文章头部 —— */
.post-page__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.post-page__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-4xl);
  font-weight: var(--weight-semibold);
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.post-page__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.post-page__date,
.post-page__reading {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.post-page__tag {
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

/* —— 正文 + TOC 布局 —— */
.post-page__body {
  display: grid;
  grid-template-columns: minmax(0, 850px) 220px;
  gap: var(--space-12);
  align-items: start;
}

.post-page__loading {
  color: var(--color-muted);
  font-size: var(--text-base);
  padding: var(--space-8) 0;
}

/* —— 兜底:文章不存在 —— */
.post-page__not-found-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.post-page__not-found {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--text-base);
}

/* —— 右侧 TOC 目录 —— */
.post-toc {
  position: sticky;
  top: var(--space-8);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font-size: var(--text-sm);
  max-height: calc(100vh - 160px);
  overflow-y: auto;
}

.post-toc__title {
  margin: 0 0 var(--space-2);
  color: var(--color-heading);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.post-toc__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.post-toc__link {
  display: block;
  padding: 4px 8px;
  border-left: 2px solid transparent;
  color: var(--color-secondary);
  font-size: var(--text-sm);
  line-height: 1.4;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background var(--transition-fast);
}

.post-toc__link:hover {
  color: var(--color-accent);
  border-left-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.post-toc__link--sub {
  padding-left: 16px;
  font-size: var(--text-xs);
  color: var(--color-muted);
}

/* —— 上一篇 / 下一篇 —— */
.post-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  margin-top: var(--space-12);
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-border);
}

/* —— 相关文章推荐 —— */
.post-related {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-8);
}

.post-related__title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

.post-related__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
}

.post-related__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base),
    transform var(--transition-base);
}

.post-related__card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
  transform: translateY(-1px);
}

.post-related__tag {
  display: inline-flex;
  align-self: flex-start;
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

.post-related__name {
  color: var(--color-heading);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color var(--transition-base);
}

.post-related__card:hover .post-related__name {
  color: var(--color-accent);
}

.post-related__meta {
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  margin-top: auto;
}

.post-nav__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base),
    transform var(--transition-base);
}

.post-nav__item:hover:not(.post-nav__item--placeholder) {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-hover);
  transform: translateY(-1px);
}

.post-nav__item--placeholder {
  visibility: hidden;
}

.post-nav__item--next {
  text-align: right;
}

.post-nav__label {
  color: var(--color-muted);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.post-nav__title {
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  line-height: 1.4;
  transition: color var(--transition-base);
}

.post-nav__item:hover:not(.post-nav__item--placeholder) .post-nav__title {
  color: var(--color-accent);
}

/* —— 返回顶部按钮 —— */
.back-to-top {
  position: fixed;
  right: 32px;
  bottom: 32px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: var(--color-secondary);
  font-size: 18px;
  cursor: pointer;
  transition:
    color var(--transition-base),
    border-color var(--transition-base),
    background var(--transition-base);
  z-index: 40;
}

.back-to-top:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.back-to-top__arrow {
  line-height: 1;
}

/* —— 返回顶部淡入淡出 —— */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-base), transform var(--transition-base);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

/* —— 响应式 —— */
@media (max-width: 1120px) {
  .post-page__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .post-toc {
    display: none;
  }
}

@media (max-width: 760px) {
  .post-page__title {
    font-size: var(--text-3xl);
  }

  .post-nav {
    grid-template-columns: 1fr;
  }

  .post-nav__item--next {
    text-align: left;
  }

  .back-to-top {
    right: 16px;
    bottom: 16px;
  }
}
</style>

<style>
/* —— 代码块复制按钮(全局,因为是通过 DOM 操作插入的) —— */
.post-content pre .code-copy {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-secondary);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: var(--weight-medium);
  cursor: pointer;
  opacity: 0;
  transition:
    opacity var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast),
    background var(--transition-fast);
}

.post-content pre:hover .code-copy {
  opacity: 1;
}

.post-content pre .code-copy:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.post-content pre .code-copy--done {
  opacity: 1;
  color: #16a34a;
  border-color: #16a34a;
}
</style>
