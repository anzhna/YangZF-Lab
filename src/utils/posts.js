/**
 * 文章数据层
 * ==============================
 * 设计原则:
 *   - 列表页只加载原始 Markdown 文本(轻量),不渲染 html
 *   - 详情页通过动态 import 按需加载完整模块(走 markdown-it 插件渲染 html)
 *   - 保留 raw 文本用于全文搜索
 *   - 支持 internal / external 双源切换(接入 Obsidian 仓库)
 */

import { contentConfig } from '@/config/content'

// —— 内部源:src/content/posts/ ——
const rawModulesInternal = import.meta.glob('/src/content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
})
const postModulesInternal = import.meta.glob('/src/content/posts/*.md')

// —— 外部源:项目根目录/content/posts/(Obsidian 仓库接入点) ——
const rawModulesExternal = import.meta.glob('/content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
})
const postModulesExternal = import.meta.glob('/content/posts/*.md')

/**
 * 简单 frontmatter 解析器
 * 仅支持 `key: value` 形式
 */
const parseFrontmatter = (raw) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return {}
  const fm = {}
  match[1].split(/\r?\n/).forEach((line) => {
    const idx = line.indexOf(':')
    if (idx === -1) return
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
    if (key) fm[key] = val
  })
  return fm
}

/**
 * 计算预计阅读时间
 */
const calculateReadingTime = (content) => {
  if (!content) return 1
  const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length
  const englishWords = (content.match(/[a-zA-Z]+/g) || []).length
  const minutes = chineseChars / 300 + englishWords / 200
  return Math.max(1, Math.ceil(minutes))
}

// 从文件路径提取 slug
const extractSlug = (path) => {
  const match = path.match(/\/([^/]+)\.md$/)
  return match ? match[1] : ''
}

/**
 * 从 raw 文本提取正文(去掉 frontmatter),用于全文搜索
 */
const extractSearchableContent = (raw) => {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').toLowerCase()
}

/**
 * 把 glob 结果转成文章对象数组
 */
const buildPosts = (rawEntries, source) => {
  return rawEntries
    .filter(([path]) => !path.split('/').pop().startsWith('_'))
    .map(([path, raw]) => {
      const fm = parseFrontmatter(raw)
      const slug = extractSlug(path)
      return {
        slug,
        // slug 加源前缀避免 both 模式下冲突
        _source: source,
        title: fm.title || '无标题',
        date: fm.date || '',
        tag: fm.tag || '',
        category: fm.category || fm.tag || '',
        excerpt: fm.excerpt || '',
        readingTime: calculateReadingTime(raw),
        _searchable: extractSearchableContent(raw)
      }
    })
}

// 根据 contentConfig.source 决定使用哪些源
const pickRawSources = () => {
  const { source } = contentConfig
  if (source === 'external') {
    return [buildPosts(Object.entries(rawModulesExternal), 'external')]
  }
  if (source === 'both') {
    return [
      buildPosts(Object.entries(rawModulesInternal), 'internal'),
      buildPosts(Object.entries(rawModulesExternal), 'external')
    ]
  }
  // 默认 internal
  return [buildPosts(Object.entries(rawModulesInternal), 'internal')]
}

/**
 * 文章列表(轻量元数据 + 搜索文本)
 * 按 date 倒序
 */
export const posts = pickRawSources()
  .flat()
  .sort((a, b) => new Date(b.date) - new Date(a.date))

/**
 * 取最新 N 篇(供首页用)
 */
export const getLatestPosts = (n) => posts.slice(0, n)

/**
 * 按 slug 查文章元数据(同步,轻量)
 * 兼容 both 模式下可能存在的源前缀
 */
export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug)

/**
 * 异步加载完整文章内容(详情页用,按需加载 html)
 */
export const loadPostContent = async (slug) => {
  const post = posts.find((p) => p.slug === slug)
  if (!post) return null

  const path = `/src/content/posts/${slug}.md`
  const externalPath = `/content/posts/${slug}.md`

  let loader = null
  if (post._source === 'external') {
    loader = postModulesExternal[externalPath]
  } else {
    loader = postModulesInternal[path]
  }
  if (!loader) return null
  const mod = await loader()
  return mod.default
}

/**
 * 上一篇/下一篇
 */
export const getAdjacentPosts = (slug) => {
  const idx = posts.findIndex((p) => p.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx < posts.length - 1 ? posts[idx + 1] : null
  }
}

/**
 * 博客统计
 */
export const getBlogStats = () => {
  if (!posts.length) return { count: 0, lastUpdate: '' }
  return { count: posts.length, lastUpdate: posts[0].date }
}

/**
 * 标签统计:返回 [{ tag, count }],按 count 倒序
 * 用于博客页顶部分类筛选条
 */
export const getTagStats = () => {
  const map = new Map()
  posts.forEach((p) => {
    const t = p.tag
    if (!t) return
    map.set(t, (map.get(t) || 0) + 1)
  })
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

/**
 * 全部标签(去重)
 */
export const getAllTags = () => getTagStats().map((t) => t.tag)

/**
 * 相关文章推荐:同标签,排除自身,最多 n 篇
 */
export const getRelatedPosts = (slug, n = 3) => {
  const current = posts.find((p) => p.slug === slug)
  if (!current) return []
  const sameTag = posts.filter(
    (p) => p.slug !== slug && p.tag && p.tag === current.tag
  )
  if (sameTag.length <= n) return sameTag
  return sameTag.slice(0, n)
}

/**
 * 搜索:标题 + 标签 + 摘要 + 全文,返回匹配的 slug 列表
 * 大小写不敏感
 */
export const searchPosts = (keyword) => {
  if (!keyword) return posts.map((p) => p.slug)
  const kw = keyword.toLowerCase().trim()
  if (!kw) return posts.map((p) => p.slug)
  return posts
    .filter((p) => {
      return (
        p.title.toLowerCase().includes(kw) ||
        p.tag.toLowerCase().includes(kw) ||
        p.excerpt.toLowerCase().includes(kw) ||
        p._searchable.includes(kw)
      )
    })
    .map((p) => p.slug)
}

/**
 * 归档结构:按年份 → 月份 分组
 * 返回 [{ year, months: [{ month, posts: [...] }] }]
 */
export const getArchive = () => {
  const yearMap = new Map()
  posts.forEach((p) => {
    if (!p.date) return
    const [year, month] = p.date.split('-')
    if (!yearMap.has(year)) yearMap.set(year, new Map())
    const monthMap = yearMap.get(year)
    if (!monthMap.has(month)) monthMap.set(month, [])
    monthMap.get(month).push(p)
  })

  return Array.from(yearMap.entries())
    .sort((a, b) => b[0] - a[0]) // 年份倒序
    .map(([year, monthMap]) => ({
      year,
      months: Array.from(monthMap.entries())
        .sort((a, b) => b[0] - a[0]) // 月份倒序
        .map(([month, items]) => ({ month, posts: items }))
    }))
}
