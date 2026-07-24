/**
 * Footer 配置
 * ==============================
 * 职责:管理页面底部所有可修改的文字与链接
 * 修改 Footer 不需要进入 Vue 文件
 */

import { siteConfig } from './site'

export const footerConfig = {
  // 品牌名称(左侧显示)
  brand: `${siteConfig.owner} Lab`,

  // 版权声明
  copyright: {
    year: '2026',
    text: `${siteConfig.owner}. 保留所有权利。`
  },

  // 右侧链接
  links: [
    { label: 'GitHub', url: siteConfig.github, external: true },
    { label: '邮箱', url: `mailto:${siteConfig.email}`, external: false }
  ],

  // 备案信息(以后如果有)
  icp: ''
}
