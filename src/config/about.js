/**
 * 关于(About)页面配置
 * ==============================
 * 职责:About 页面所有可修改的文字与数据
 * 合并了原 profile.js 的内容
 */

import { siteConfig } from './site'

export const aboutConfig = {
  // —— 页面头部 ——
  title: '关于我',
  description: '这里展示学习经历、技术方向与联系方式,深入了解请加微信。',

  // —— 个人简介(左侧)——
  profile: {
    sectionTitle: '个人简介',
    items: [
      { label: '学校', value: '辽宁石油化工大学' },
      { label: '专业', value: '人工智能' },
      { label: '技术方向', value: 'Java 后端、AI 应用开发' },
      { label: '联系方式', value: siteConfig.email, isEmail: true }
    ]
  },

  // —— 实习经历(右侧)——
  experience: {
    sectionTitle: '实习经历',
    items: [
      {
        period: '2026.01 — 2026.04',
        org: '新开普股份有限公司',
        role: 'ai应用开发实习生',
        desc: '参与公司教学平台ai助手开发,平台内部教学演示系统开发。'
      },
      {
        period: '2024.07 — 2025.02',
        org: '上海宇据科技有限公司',
        role: '软件开发实习生',
        desc: '参与数据平台后端开发,设计用户排行榜等内容。'
      }
    ]
  },

  // —— 技术栈 ——
  techStack: {
    sectionTitle: '技术栈',
    items: siteConfig.techStack
  },

  // —— 目前方向 ——
  direction: {
    sectionTitle: '目前方向',
    text: 'Java 后端、AI 应用开发'
  }
}
