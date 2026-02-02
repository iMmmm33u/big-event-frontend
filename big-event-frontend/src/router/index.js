import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import DashboardLayout from '../views/DashboardLayout.vue'
import HomeView from '../views/HomeView.vue'
import ProfileView from '../views/ProfileView.vue'
import PasswordView from '../views/PasswordView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import CategoryDetailView from '../views/CategoryDetailView.vue'
import ArticlesView from '../views/ArticlesView.vue'
import ArticleCreateView from '../views/ArticleCreateView.vue'
import ArticleEditView from '../views/ArticleEditView.vue'

const routes = [
  {
    path: '/',
    redirect: () => (localStorage.getItem('token') ? '/app' : '/login'),
  },
  {
    path: '/login',
    component: LoginView,
    meta: { guestOnly: true, title: '登录' },
  },
  {
    path: '/register',
    component: RegisterView,
    meta: { guestOnly: true, title: '注册' },
  },
  {
    path: '/app',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', component: HomeView, meta: { title: '概览' } },
      { path: 'profile', component: ProfileView, meta: { title: '个人资料' } },
      { path: 'password', component: PasswordView, meta: { title: '修改密码' } },
      { path: 'categories', component: CategoriesView, meta: { title: '分类管理' } },
      { path: 'categories/:id', component: CategoryDetailView, meta: { title: '分类详情' } },
      { path: 'articles', component: ArticlesView, meta: { title: '文章管理' } },
      { path: 'articles/new', component: ArticleCreateView, meta: { title: '发布文章' } },
      { path: 'articles/:id/edit', component: ArticleEditView, meta: { title: '编辑文章' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && token) return '/app'
  return true
})

router.afterEach((to) => {
  const baseTitle = '文件管理系统'
  const pageTitle = to.meta?.title ? `${to.meta.title} - ${baseTitle}` : baseTitle
  document.title = pageTitle
})

export default router
