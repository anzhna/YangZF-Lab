/**
 * 文章数据层
 * ==============================
 * 设计原则:
 *   - 列表页只加载原始 Markdown 文本(轻量),不渲染 html
 *   - 详情页通过动态 import 按需加载完整模块(走 markdown-it 插件渲染 html)
 *   - 保留 raw 文本用于全文搜索
 *   - 支持 internal / external 双源切换(接入 Obsidian 仓库)
 *   - 分类(category)由文件路径的一级目录名自动生成,无需 frontmatter
 */

import { contentConfig } from '@/config/content'

// —— 内部源:src/content/posts/(递归读取多级子目录,适配 Obsidian 同步结构) ——
const rawModulesInternal = import.meta.glob('/src/content/posts/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
})
const postModulesInternal = import.meta.glob('/src/content/posts/**/*.md', {
  eager: true
})

// —— 外部源:项目根目录/content/posts/(Obsidian 仓库接入点) ——
const rawModulesExternal = import.meta.glob('/content/posts/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
})
const postModulesExternal = import.meta.glob('/content/posts/**/*.md', {
  eager: true
})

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

/**
 * 从 glob 路径生成 slug(用相对 posts 目录的完整路径,避免多级目录同名冲突)
 * /src/content/posts/java公开课/Bean的生命周期.md → java公开课/Bean的生命周期
 */
const buildSlug = (path) => {
  const match = path.match(/\/posts\/(.+)\.md$/)
  return match ? match[1] : ''
}

/**
 * 从 glob 路径提取分类(一级目录名)
 * /src/content/posts/java公开课/Bean的生命周期.md → java公开课
 * /src/content/posts/2026-07-redis.md → 未分类
 */
const DEFAULT_CATEGORY = '未分类'
const buildCategory = (path) => {
  const match = path.match(/\/posts\/([^/]+)/)
  if (!match) return DEFAULT_CATEGORY
  const seg = match[1]
  // 如果第一段本身就是文件名(说明在 posts 根目录),归为未分类
  if (seg.endsWith('.md')) return DEFAULT_CATEGORY
  return seg
}

/**
 * 从文件名提取标题(去掉扩展名)
 */
const extractTitleFromFilename = (path) => {
  const match = path.match(/\/([^/]+)\.md$/)
  return match ? match[1] : '无标题'
}

/**
 * 自动截取正文前 N 个字作为 excerpt
 */
const buildExcerpt = (content, maxLen = 100) => {
  if (!content) return ''
  const text = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > maxLen ? text.slice(0, maxLen) + '…' : text
}

/**
 * 从 raw 文本提取正文(去掉 frontmatter),用于全文搜索
 */
const extractSearchableContent = (raw) => {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').toLowerCase()
}

const DEFAULT_TAG = '技术笔记'
const todayISO = () => new Date().toISOString().slice(0, 10)

/**
 * 判断文件是否应被过滤(模板、隐藏文件)
 */
const shouldSkip = (path) => {
  const filename = path.split('/').pop()
  return filename.startsWith('_') || filename.startsWith('.')
}

/**
 * 把 glob 结果转成文章对象数组
 * 对缺失 frontmatter 的文件做兜底:
 *   - title 取文件名
 *   - date 取当前日期
 *   - tag 默认"技术笔记"
 *   - category 取一级目录名(优先),无目录则"未分类"
 *   - excerpt 取正文前 100 字
 */
const buildPosts = (rawEntries, source) => {
  return rawEntries
    .filter(([path]) => !shouldSkip(path))
    .map(([path, raw]) => {
      const fm = parseFrontmatter(raw)
      const slug = buildSlug(path)
      const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '')
      return {
        slug,
        _source: source,
        title: fm.title || extractTitleFromFilename(path),
        date: fm.date || todayISO(),
        tag: fm.tag || DEFAULT_TAG,
        // category 优先取目录名,frontmatter 可覆盖
        category: fm.category || buildCategory(path),
        excerpt: fm.excerpt || buildExcerpt(body),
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
 */
export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug)

/**
 * 加载完整文章内容(详情页用,含渲染后 html)
 * 由于使用 eager glob,所有文章在构建时已收集,同步返回
 */
export const loadPostContent = async (slug) => {
  const post = posts.find((p) => p.slug === slug)
  if (!post) return null

  const path = `/src/content/posts/${slug}.md`
  const externalPath = `/content/posts/${slug}.md`

  let mod = null
  if (post._source === 'external') {
    mod = postModulesExternal[externalPath]
  } else {
    mod = postModulesInternal[path]
  }
  if (!mod) return null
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
  // 优先同标签,其次同分类
  const sameTag = posts.filter(
    (p) => p.slug !== slug && p.tag && p.tag === current.tag
  )
  if (sameTag.length <= n) {
    // 不够再用同分类补
    const sameCategory = posts.filter(
      (p) =>
        p.slug !== slug &&
        p.category === current.category &&
        !sameTag.includes(p)
    )
    return [...sameTag, ...sameCategory].slice(0, n)
  }
  return sameTag.slice(0, n)
}

/**
 * 搜索:标题 + 标签 + 摘要 + 全文,返回匹配的文章数组
 */
export const searchPosts = (keyword) => {
  if (!keyword) return posts.slice()
  const kw = keyword.toLowerCase().trim()
  if (!kw) return posts.slice()
  return posts.filter((p) => {
    return (
      p.title.toLowerCase().includes(kw) ||
      p.tag.toLowerCase().includes(kw) ||
      p.excerpt.toLowerCase().includes(kw) ||
      p._searchable.includes(kw)
    )
  })
}

/**
 * 全部分类(含数量),按文章数倒序
 * 返回 [{ name, count }]
 */
export const getCategories = () => {
  const map = new Map()
  posts.forEach((p) => {
    const c = p.category || DEFAULT_CATEGORY
    map.set(c, (map.get(c) || 0) + 1)
  })
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

/**
 * 获取指定分类下的全部文章(按 date 倒序)
 */
export const getPostsByCategory = (category) => {
  return posts.filter((p) => (p.category || DEFAULT_CATEGORY) === category)
}
