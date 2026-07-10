/**
 * 博客文章配置
 * 后续 CMS 可管理文章 CRUD,此处为占位数据
 */
export const blogConfig = {
  // 博客状态
  status: {
    badge: '开发中',
    title: '博客功能正在搭建',
    desc: '计划以 Markdown 沉淀 Java、Redis、MySQL、分布式系统笔记,并按技术标签、项目关联与发布时间组织展示。'
  },

  // 路线图
  roadmap: [
    {
      title: 'Markdown Blog',
      desc: '将文章以 Markdown 文件维护,适合沉淀 Java、Redis、MySQL、分布式系统笔记。'
    },
    {
      title: 'VitePress Integration',
      desc: '把系统化文档迁移到 VitePress,形成独立的知识库和教程入口。'
    },
    {
      title: 'Article Showcase',
      desc: '按技术标签、项目关联和发布时间展示文章,和项目页形成互相引用。'
    }
  ],

  // 最新文章(占位,后续 CMS 管理)
  latestPosts: [
    {
      date: '2026.07',
      title: 'Redis 多级缓存实战:从布隆过滤器到缓存雪崩防御',
      tag: 'Redis',
      excerpt: '深入分析多级缓存架构的设计与落地,涵盖布隆过滤器、缓存穿透、雪崩、击穿的全套防御方案。'
    },
    {
      date: '2026.06',
      title: 'RAG 系统拆解:文档切分、向量检索与 Rerank',
      tag: 'AI',
      excerpt: '从 0 到 1 搭建 RAG 知识库,理解文档切分策略、向量检索原理与重排序模型的作用。'
    },
    {
      date: '2026.05',
      title: 'Seata 分布式事务在挂号系统中的落地',
      tag: '分布式',
      excerpt: '结合医院挂号系统,讲解 Seata AT 模式的工作原理与生产环境踩坑记录。'
    },
    {
      date: '2026.04',
      title: '从 0 到 1 搭建个人门户:Vue3 + Vite + Naive UI',
      tag: '前端',
      excerpt: '记录个人网站从设计到部署的完整流程,分享极简风格的设计决策与组件封装。'
    }
  ]
}
