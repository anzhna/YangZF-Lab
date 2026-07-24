/**
 * Markdown 渲染工具(客户端运行时)
 * ==============================
 * 复用项目已有的 markdown-it + markdown-it-highlightjs 依赖
 * 用于把 AI 流式返回的 markdown 文本渲染成 HTML
 *
 * 与 vite.config.js 中的 markdownPlugin 区别:
 *   - markdownPlugin 在构建时把 .md 文件转 ES 模块(给文章详情页用)
 *   - 本模块在浏览器运行时渲染(给 AI 回复用)
 */

import MarkdownIt from 'markdown-it'
import markdownItHighlightjs from 'markdown-it-highlightjs'

const md = new MarkdownIt({
  html: false, // 禁止内嵌 HTML(防 XSS,AI 输出不可信)
  linkify: true,
  typographer: true,
  breaks: false
})

md.use(markdownItHighlightjs)

/**
 * 渲染 markdown 为 HTML
 * @param {string} text - markdown 原文
 * @returns {string} - 渲染后的 HTML
 */
export function renderMarkdown(text) {
  if (!text) return ''
  return md.render(text)
}

export default md
