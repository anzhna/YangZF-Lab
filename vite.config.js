import { fileURLToPath, URL } from 'node:url'
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, basename } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import MarkdownIt from 'markdown-it'
import markdownItHighlightjs from 'markdown-it-highlightjs'
import matter from 'gray-matter'

// 初始化 markdown-it:启用 HTML 内嵌 + 链接自动识别
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

// 代码高亮:支持 Java / JavaScript / SQL / JSON / Bash 等语言
md.use(markdownItHighlightjs)

/**
 * Vite 插件:把 .md 文件转成 ES 模块
 * 导出结构:{ frontmatter, html, content }
 */
function markdownPlugin() {
  return {
    name: 'vite-plugin-markdown',
    transform(code, id) {
      if (!id.endsWith('.md')) return null
      const { data: frontmatter, content } = matter(code)
      const html = md.render(content)
      const exportCode = `export default ${JSON.stringify({
        frontmatter,
        html,
        content
      })}`
      return exportCode
    }
  }
}

/**
 * 站点配置(RSS 生成用)
 * 线上部署后请把 siteUrl 改成你的正式域名
 */
const SITE_URL = process.env.SITE_URL || 'https://yangzf-lab.vercel.app'
const SITE_TITLE = 'YangZF Lab'
const SITE_DESC = '记录学习、开发、思考与实践。'

/**
 * 收集 posts 目录下的全部文章(用于 RSS 生成)
 * 同时扫描 internal 与 external 两个目录,保证 RSS 与页面一致
 */
const collectPostsForRss = () => {
  const dirs = [
    join(process.cwd(), 'src/content/posts'),
    join(process.cwd(), 'content/posts')
  ]
  const items = []
  dirs.forEach((dir) => {
    if (!existsSync(dir)) return
    readdirSync(dir).forEach((file) => {
      if (!file.endsWith('.md') || file.startsWith('_')) return
      const full = join(dir, file)
      const raw = readFileSync(full, 'utf-8')
      const { data: fm } = matter(raw)
      const slug = basename(file, '.md')
      items.push({
        slug,
        title: fm.title || slug,
        date: fm.date || '',
        tag: fm.tag || '',
        excerpt: fm.excerpt || ''
      })
    })
  })
  // 按 date 倒序
  return items.sort((a, b) => new Date(b.date) - new Date(a.date))
}

/**
 * 转义 XML 特殊字符
 */
const escapeXml = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

/**
 * 生成 RSS 2.0 XML
 */
const buildRssXml = (posts) => {
  const lastBuild = new Date().toUTCString()
  const items = posts
    .map((p) => {
      const link = `${SITE_URL}/blog/${p.slug}`
      const pubDate = p.date ? new Date(p.date).toUTCString() : lastBuild
      return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(p.excerpt || p.title)}</description>
      ${p.tag ? `<category>${escapeXml(p.tag)}</category>` : ''}
    </item>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(SITE_DESC)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${items}
  </channel>
</rss>
`
}

/**
 * Vite 插件:构建完成后生成 /dist/rss.xml
 * 部署后访问 https://你的域名/rss.xml 即可被订阅器抓取
 */
function rssPlugin() {
  return {
    name: 'vite-plugin-rss',
    apply: 'build',
    closeBundle() {
      const posts = collectPostsForRss()
      const xml = buildRssXml(posts)
      const outDir = join(process.cwd(), 'dist')
      if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
      writeFileSync(join(outDir, 'rss.xml'), xml, 'utf-8')
      // 同步写一份 feed.xml 别名,兼容更多订阅器
      writeFileSync(join(outDir, 'feed.xml'), xml, 'utf-8')
      console.log(`[rss] generated rss.xml with ${posts.length} posts`)
    }
  }
}

export default defineConfig({
  plugins: [vue(), markdownPlugin(), rssPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
