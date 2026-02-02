<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../api/user'

const router = useRouter()
const route = useRoute()
const form = reactive({
  username: '',
  password: '',
})
const loading = ref(false)
const error = ref('')

const submit = async () => {
  error.value = ''
  loading.value = true
  try {
    await login({ ...form })
    const redirect = route.query.redirect || '/app'
    router.push(redirect)
  } catch (err) {
    error.value = err?.message || '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-layout">
    <div class="card auth-card">
      <h1 class="section-title">欢迎</h1>
      <p class="muted">登录后可管理分类与文章内容。</p>

      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label>用户名</label>
          <input v-model.trim="form.username" placeholder="1-16 位字符" autocomplete="username" />
        </div>
        <div class="field">
          <label>密码</label>
          <input
            v-model.trim="form.password"
            type="password"
            placeholder="5-16 位字符"
            autocomplete="current-password"
          />
        </div>

        <div v-if="error" class="alert">{{ error }}</div>

        <button class="button" type="submit" :disabled="loading">
          {{ loading ? '登录中...' : '登录' }}
        </button>
      </form>

      <p class="muted">
        还没有账号？
        <RouterLink to="/register">立即注册</RouterLink>
      </p>
    </div>
  </div>
</template>
