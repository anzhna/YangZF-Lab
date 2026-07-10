/**
 * 个人简介配置
 * 后续 CMS 可直接管理此文件内容
 */
export const profileConfig = {
  // 基础信息
  basic: {
    school: '辽宁石油化工大学',
    major: '人工智能',
    direction: 'Java 后端、AI 应用开发',
    location: '辽宁'
  },

  // 实习经历
  experiences: [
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
  ],

  // 技能熟练度(后续 CMS 可扩展为可视化进度)
  skills: [
    { name: 'Java', level: '熟练' },
    { name: 'SpringBoot', level: '熟练' },
    { name: 'Redis', level: '熟练' },
    { name: 'MySQL', level: '熟练' },
    { name: 'RabbitMQ', level: '掌握' },
    { name: 'Neo4j', level: '掌握' },
    { name: 'RAG', level: '掌握' },
    { name: 'Vue3', level: '了解' }
  ]
}
