/**
 * 社交链接配置
 * 全站所有 GitHub / Email 等链接统一从此文件读取
 * 确保地址唯一性,避免出现多个不同 URL
 */
import { siteConfig } from './site'

export const socialConfig = {
  github: {
    label: 'GitHub',
    url: siteConfig.github,
    icon: 'github'
  },
  email: {
    label: '邮箱',
    url: `mailto:${siteConfig.email}`,
    icon: 'mail'
  },
  wechat: {
    label: '微信',
    url: '',
    note: '深入了解请加微信'
  }
}
