import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'YangZF Lab' }
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: { title: '项目 - YangZF Lab' }
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/views/BlogView.vue'),
    meta: { title: '博客 - YangZF Lab' }
  },
  {
    // slug 支持多级目录(如 java八股/Bean的循环依赖),用 (.*)* 匹配
    path: '/blog/:slug(.*)*',
    name: 'post',
    component: () => import('@/views/PostView.vue'),
    meta: { title: '文章 - YangZF Lab' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: '关于我 - YangZF Lab' }
  },
  {
    // 分类页:支持中文路径(会自动 encode/decode)
    path: '/category/:category',
    name: 'category',
    component: () => import('@/views/CategoryView.vue'),
    meta: { title: '分类 - YangZF Lab' }
  },
  {
    // catch-all 404:匹配所有未定义路由
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '404 - YangZF Lab' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  // 文章详情页由 PostView 动态设置 title(含文章标题),不在此处覆盖
  if (to.name === 'post') return
  document.title = to.meta.title || 'YangZF Lab'
})

export default router
