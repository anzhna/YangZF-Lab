/**
 * 首页(Home)配置
 * ==============================
 * 职责:首页所有可修改的静态文字
 * 包括 Hero 区域、各模块标题/描述、按钮文字
 */

import { siteConfig } from './site'

export const homeConfig = {
  // —— Hero 区域 ——
  hero: {
    eyebrow: siteConfig.headline,
    title: siteConfig.name,
    intro: siteConfig.intro,
    primaryBtn: '查看项目',
    secondaryBtn: 'GitHub'
  },

  // —— Hero 右侧开发者面板 ——
  dashboard: {
    role: 'Java Backend / AI Application Developer',
    bio: '专注高并发后端架构与 RAG 知识库系统落地。',

    availability: {
      label: '实习意向',
      value: 'Java开发/ai应用开发'
    },

    stats: [
      { num: 3, label: '项目' },
      { num: 4, label: '文章' },
      { num: 2, label: '实习' }
    ],

    currentlyBuilding: {
      label: 'Currently Building',
      items: [
        { name: '个人博客系统', desc: 'Markdown 沉淀 + 标签体系' },
        { name: 'RAG 知识库', desc: '文档检索 + 图谱增强 + 重排序' }
      ]
    },

    currentFocus: {
      label: 'Current Focus',
      items: [
        '高并发后端架构',
        '分布式缓存与事务',
        'AI Agent 应用',
        'RAG 知识库系统'
      ]
    },

    latestUpdate: {
      label: 'Latest Update',
      items: [
        { time: '07月', text: '完善个人门户,博客系统规划中' },
        { time: '06月', text: 'RAG 问答系统完成核心检索链路' },
        { time: '05月', text: 'Seata 分布式事务落地挂号系统' }
      ]
    },

    techStack: {
      label: 'Tech Stack',
      items: ['Java', 'Spring', 'Redis', 'MySQL', 'RabbitMQ', 'Neo4j', 'RAG', 'Vue3']
    },

    lastUpdated: 'Updated 2 days ago'
  },

  // —— 精选项目模块 ——
  featured: {
    title: '精选项目',
    desc: '近期落地的代表作品,涵盖后端架构与 AI 应用',
    moreLink: '全部项目',
    viewDetail: '查看详情'
  },

  // —— 技术栈模块 ——
  tech: {
    title: '技术栈',
    desc: '按方向归类,标注当前主要用途',
    groups: [
      {
        label: 'Java 后端',
        icon: 'J',
        hint: '业务核心,服务端主力',
        items: ['Java', 'Spring Boot', 'Spring Cloud', 'MyBatis-Plus', 'AOP', '事务管理']
      },
      {
        label: '数据库与中间件',
        icon: 'D',
        hint: '存储、缓存与消息队列',
        items: ['MySQL', 'Redis', 'RabbitMQ', 'Redisson', 'Seata']
      },
      {
        label: 'AI 应用开发',
        icon: 'A',
        hint: '大模型应用与 RAG 工程',
        items: ['LangChain', 'LangGraph', 'RAG', 'Prompt 工程', '向量数据库', 'SSE 流式']
      }
    ]
  },

  // —— 最新博客模块 ——
  blog: {
    title: '最新博客',
    desc: '最近的写作与思考',
    moreLink: '查看全部'
  },

  // —— 滚动提示 ——
  scrollIndicator: '向下探索'
}
