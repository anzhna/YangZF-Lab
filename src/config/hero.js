/**
 * Hero 右侧 Developer Profile 配置
 * 后续 CMS 可管理此面板内容,或接入 GitHub API / 博客统计
 */
export const heroDashboard = {
  // 当前身份
  role: 'Java Backend / AI Application Developer',
  bio: '专注高并发后端架构与 RAG 知识库系统落地。',

  // 实习状态
  availability: {
    label: '实习意向',
    value: 'Java开发/ai应用开发'
  },

  // 核心数据(简洁指标)
  stats: [
    { num: 3, label: '项目' },
    { num: 4, label: '文章' },
    { num: 2, label: '实习' }
  ],

  // Currently Building —— 正在构建
  currentlyBuilding: {
    label: 'Currently Building',
    items: [
      { name: '个人博客系统', desc: 'Markdown 沉淀 + 标签体系' },
      { name: 'RAG 知识库', desc: '文档检索 + 图谱增强 + 重排序' }
    ]
  },

  // Current Focus —— 当前关注
  currentFocus: {
    label: 'Current Focus',
    items: [
      '高并发后端架构',
      '分布式缓存与事务',
      'AI Agent 应用',
      'RAG 知识库系统'
    ]
  },

  // Latest Update —— 最近动态
  latestUpdate: {
    label: 'Latest Update',
    items: [
      { time: '07月', text: '完善个人门户,博客系统规划中' },
      { time: '06月', text: 'RAG 问答系统完成核心检索链路' },
      { time: '05月', text: 'Seata 分布式事务落地挂号系统' }
    ]
  },

  // Tech Stack —— 技术栈(精简展示)
  techStack: {
    label: 'Tech Stack',
    items: ['Java', 'Spring', 'Redis', 'MySQL', 'RabbitMQ', 'Neo4j', 'RAG', 'Vue3']
  },

  // 最后更新时间(增加真实感,后续 CMS 维护)
  lastUpdated: 'Updated 2 days ago'
}
