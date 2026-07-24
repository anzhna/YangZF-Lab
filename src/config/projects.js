/**
 * 项目(Projects)页面配置
 * ==============================
 * 职责:项目数据 + Projects 页面所有静态文字
 * 以后只需修改本文件即可更新整个 Projects 页面与首页「精选项目」,无需修改组件代码。
 *
 * 数据结构说明:
 * - name: 项目名称
 * - desc: 一句话简介(重点说明解决了什么问题,而非技术)
 * - tech: 技术栈数组(4~6 个)
 * - status: 项目状态,'completed' | 'in_progress' | 'deprecated'
 * - github: GitHub 仓库地址(为空字符串则不显示 GitHub 图标)
 * - detail: 项目详情页地址(可为内链 '/projects/xxx' 或外链)
 * - featured: 是否展示在「核心项目」区域(true 展示大卡片,首页精选项目也取 featured)
 * - visible: 是否在页面展示(false 则完全隐藏)
 */

export const projects = [
  {
    name: 'spring error ai',
    desc: 'Spring Boot 开发者的 AI 错误诊断助手，让异常分析更快、更准确。1.0版本已经上架idea插件市场。',
    tech: ['Java', 'IntelliJ Platform SDK', 'Gradle', 'Swing'],
    status: 'in_progress',
    github: 'https://github.com/anzhna/spring-error-ai',
    detail: '',
    featured: true,
    visible: true
  },
  {
    name: '医院智能挂号系统',
    desc: '解决高并发挂号场景下的稳定性与数据一致性问题,支持智能分诊与缓存治理。',
    tech: ['SpringBoot', 'Redis', 'MySQL', 'Redisson','Sa-token','docker'],
    status: 'completed',
    github: 'https://github.com/anzhna/Doctor-AI-Engine',
    detail: '',
    featured: true,
    visible: true
  },
  {
    name: '多租户ai教学平台',
    desc: '让大模型基于课程知识库精准回答,支持文档检索、图谱增强与回答重排序。',
    tech: ['BladeX','RagFlow', 'Neo4j', 'Redis', '百炼大模型'],
    status: 'completed',
    github: '',
    detail: '',
    featured: true,
    visible: true
  },


  // —— 更多项目(GitHub 公开仓库,仅展示名称 + GitHub 图标)——
  {
    name: 'ai自动生成教学ppt',
    desc: '',
    tech: [],
    status: 'in_progress',
    github: '',
    detail: '',
    featured: false,
    visible: true
  },
  {
    name: '在线订购服务app',
    desc: '',
    tech: [],
    status: 'completed',
    github: '',
    detail: '',
    featured: false,
    visible: true
  },
  {
    name: '',
    desc: '',
    tech: [],
    status: 'completed',
    github: 'https://github.com/anzhna',
    detail: '',
    featured: false,
    visible: true
  },
  {
    name: '',
    desc: '',
    tech: [],
    status: 'in_progress',
    github: 'https://github.com/anzhna',
    detail: '',
    featured: false,
    visible: true
  }
]

// 项目状态映射
export const projectStatus = {
  completed: { label: '已完成', dot: '#22c55e' },
  in_progress: { label: '开发中', dot: '#eab308' },
  deprecated: { label: '已停止维护', dot: '#9ca3af' }
}

// —— 页面静态文字 ——
export const projectsConfig = {
  // 页面头部
  title: '项目',
  description: '我已经完成或正在完成的项目。',

  // 核心项目区
  featured: {
    title: '核心项目',
    desc: '近期投入精力最多的代表作品'
  },

  // 更多项目区
  more: {
    title: '更多项目',
    desc: 'GitHub 上的其它公开项目'
  },

  // 空状态
  emptyText: '暂无项目。'
}
