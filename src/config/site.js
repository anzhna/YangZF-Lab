/**
 * 网站公共配置
 * ==============================
 * 职责:全站共用的品牌信息、导航菜单、联系方式、SEO 基础配置
 * 不放任何页面专属内容(页面内容分别由 home/blog/projects/about.js 管理)
 */

export const siteConfig = {
  // —— 品牌 ——
  name: 'YangZF Lab',
  owner: 'YangZF',
  headline: 'Java 后端 / AI 应用开发',
  intro: '专注 Java 后端、AI 应用开发与工程化实践。',

  // —— 联系方式 ——
  github: 'https://github.com/anzhna',
  email: 'zhifei2005@outlook.com',

  // —— 导航菜单 ——
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Blog', to: '/blog' },
    { label: 'About', to: '/about' }
  ],

  // —— SEO ——
  seo: {
    title: 'YangZF Lab',
    description: 'YangZF Lab - Java 后端开发者个人技术平台,展示项目、博客、技术栈与在线 Demo。',
    favicon: '/favicon.ico'
  },

  // —— 技术栈(About 页面用)——
  techStack: [
    'Java',
    'SpringBoot',
    'SpringCloud',
    'Redis',
    'MySQL',
    'RabbitMQ',
    'Neo4j',
    'RAG',
    'Vue3'
  ]
}
