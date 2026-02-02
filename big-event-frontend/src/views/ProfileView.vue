<script setup>
import { onMounted, reactive, ref } from 'vue'
import { getUserInfo, updateAvatar, updateUser } from '../api/user'
import { uploadFile } from '../api/upload'

const profile = ref(null)
const form = reactive({
  id: '',
  nickname: '',
  email: '',
  userPic: '',
})
const loading = ref(false)
const error = ref('')
const success = ref('')

const normalizeUrl = (url) => {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  const base = import.meta.env.VITE_API_BASE_URL || window.location.origin
  return `${base}${url.startsWith('/') ? '' : '/'}${url}`
}

const loadProfile = async () => {
  loading.value = true
  try {
    profile.value = await getUserInfo()
    Object.assign(form, {
      id: profile.value.id,
      nickname: profile.value.nickname || '',
      email: profile.value.email || '',
      userPic: normalizeUrl(profile.value.userPic || ''),
    })
  } catch (err) {
    error.value = err?.message || '获取资料失败'
  } finally {
    loading.value = false
  }
}

const saveProfile = async () => {
  error.value = ''
  success.value = ''
  try {
    await updateUser({
      id: form.id,
      nickname: form.nickname,
      email: form.email,
    })
    success.value = '资料已更新'
  } catch (err) {
    error.value = err?.message || '更新失败'
  }
}

const handleAvatar = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  error.value = ''
  success.value = ''
  try {
    const url = await uploadFile(file)
    const normalizedUrl = normalizeUrl(url)
    form.userPic = normalizedUrl
    await updateAvatar(normalizedUrl)
    success.value = '头像已更新'
  } catch (err) {
    error.value = err?.message || '头像更新失败'
  }
}

onMounted(loadProfile)
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">个人资料</h1>
      <p class="muted">更新你的昵称、邮箱与头像。</p>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="saveProfile">
        <div class="field">
          <label>昵称</label>
          <input v-model.trim="form.nickname" placeholder="1-10 位字符" />
        </div>
        <div class="field">
          <label>邮箱</label>
          <input v-model.trim="form.email" type="email" placeholder="name@example.com" />
        </div>
        <div class="field">
          <label>头像链接</label>
          <input v-model.trim="form.userPic" placeholder="https://" />
        </div>
        <div class="row">
          <label class="button secondary">
            上传头像
            <input type="file" hidden accept="image/*" @change="handleAvatar" />
          </label>
          <button class="button" type="submit" :disabled="loading">保存资料</button>
        </div>

        <div v-if="form.userPic" class="row">
          <img :src="form.userPic" alt="avatar" style="width:72px;height:72px;border-radius:16px;" />
        </div>

        <div v-if="error" class="alert">{{ error }}</div>
        <div v-if="success" class="card">{{ success }}</div>
      </form>
    </div>
  </div>
</template>
