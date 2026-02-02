<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../api/user'

const router = useRouter()
const form = reactive({
  username: '',
  password: '',
})
const loading = ref(false)
const error = ref('')
const success = ref('')

const submit = async () => {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    await register({ ...form })
    success.value = '注册成功，请登录。'
    router.push('/login')
  } catch (err) {
    error.value = err?.message || '注册失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-layout">
    <div class="card auth-card">
      <h1 class="section-title">创建账号</h1>
      <p class="muted">设置用户名和密码后即可使用。</p>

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
            autocomplete="new-password"
          />
        </div>

        <div v-if="error" class="alert">{{ error }}</div>
        <div v-if="success" class="card">{{ success }}</div>

        <button class="button" type="submit" :disabled="loading">
          {{ loading ? '创建中...' : '创建账号' }}
        </button>
      </form>

      <p class="muted">
        已有账号？
        <RouterLink to="/login">去登录</RouterLink>
      </p>
    </div>
  </div>
</template>
