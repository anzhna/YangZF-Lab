/**
 * 博客(Blog)页面配置
 * ==============================
 * 职责:博客列表页、分类页、文章详情页的所有静态文字
 * 文章数据由 src/utils/posts.js 从 Markdown 读取,不放在这里
 */

export const blogConfig = {
  // —— 博客首页 ——
  index: {
    title: '博客',
    subtitle: '记录学习、开发、思考与实践',
    // 默认展示最新文章数量
    latestCount: 5,
    // 空状态
    emptyText: '该分类下暂无文章。'
  },

  // —— 分类页(/category/:category)——
  category: {
    backLink: '博客',
    allLabel: '全部文章',
    countSuffix: '篇文章',
    searchPlaceholder: '搜索本分类下的文章…',
    searchLabel: '搜索文章',
    sortLabel: '排序方式',
    sortOptions: [
      { value: 'newest', label: '最新发布' },
      { value: 'oldest', label: '最早发布' },
      { value: 'reading', label: '阅读时间' },
      { value: 'title', label: '标题' }
    ],
    prevPage: '上一页',
    nextPage: '下一页',
    emptyText: '该分类下暂无文章',
    emptySearch: (kw) => `没有匹配「${kw}」的文章`
  },

  // —— 文章详情页 ——
  post: {
    backLink: '返回主页',
    readingSuffix: '分钟阅读',
    tocTitle: '目录',
    prevLabel: '上一篇',
    nextLabel: '下一篇',
    relatedTitle: '相关文章',
    notFoundText: '文章不存在或已被删除。',
    loadingText: '加载中…'
  }
}
