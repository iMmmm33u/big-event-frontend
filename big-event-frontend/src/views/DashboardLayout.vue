<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getUserInfo, logout } from '../api/user'

const router = useRouter()
const route = useRoute()
const user = ref(null)
const error = ref('')

const loadUser = async () => {
  error.value = ''
  try {
    user.value = await getUserInfo()
  } catch (err) {
    error.value = err?.message || '用户信息获取失败'
    logout()
    router.push('/login')
  }
}

const handleLogout = () => {
  logout()
  router.push('/login')
}

onMounted(loadUser)
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="brand">文件管理控制台</div>
      <nav class="app-nav">
        <RouterLink
          to="/app"
          active-class=""
          exact-active-class=""
          :class="{ 'router-link-active': route.path === '/app' }"
        >
          概览
        </RouterLink>
        <RouterLink to="/app/articles">文章</RouterLink>
        <RouterLink to="/app/articles/new">发布文章</RouterLink>
        <RouterLink to="/app/categories">分类</RouterLink>
        <RouterLink to="/app/profile">个人资料</RouterLink>
        <RouterLink to="/app/password">修改密码</RouterLink>
      </nav>
      <div class="app-actions">
        <span v-if="user" class="user-pill">{{ user.nickname || user.username }}</span>
        <button class="button ghost" type="button" @click="handleLogout">退出登录</button>
      </div>
    </header>

    <main class="app-main">
      <div v-if="error" class="alert">{{ error }}</div>
      <router-view />
    </main>
  </div>
</template>
