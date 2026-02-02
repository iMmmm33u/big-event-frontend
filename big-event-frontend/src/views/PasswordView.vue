<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { logout, updatePassword } from '../api/user'

const router = useRouter()
const form = reactive({
  old_pwd: '',
  new_pwd: '',
  re_pwd: '',
})
const error = ref('')
const success = ref('')
const loading = ref(false)

const submit = async () => {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    await updatePassword({ ...form })
    success.value = '密码已更新，请重新登录。'
    logout()
    router.push('/login')
  } catch (err) {
    error.value = err?.message || '更新失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">修改密码</h1>
      <p class="muted">修改密码后当前登录会失效。</p>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label>当前密码</label>
          <input v-model.trim="form.old_pwd" type="password" />
        </div>
        <div class="field">
          <label>新密码</label>
          <input v-model.trim="form.new_pwd" type="password" />
        </div>
        <div class="field">
          <label>确认新密码</label>
          <input v-model.trim="form.re_pwd" type="password" />
        </div>
        <button class="button" type="submit" :disabled="loading">
          {{ loading ? '更新中...' : '确认修改' }}
        </button>
        <div v-if="error" class="alert">{{ error }}</div>
        <div v-if="success" class="card">{{ success }}</div>
      </form>
    </div>
  </div>
</template>
