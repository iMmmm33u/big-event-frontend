<script setup>
import { onMounted, reactive, ref } from 'vue'
import { createArticle } from '../api/article'
import { listCategories } from '../api/category'
import { uploadFile } from '../api/upload'

const form = reactive({
  title: '',
  content: '',
  coverImg: '',
  state: '已发布',
  categoryId: '',
})
const categories = ref([])
const error = ref('')
const success = ref('')
const loading = ref(false)
const coverInput = ref(null)

const loadCategories = async () => {
  categories.value = await listCategories()
  if (!form.categoryId && categories.value.length) {
    form.categoryId = categories.value[0].id
  }
}

const handleCover = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  error.value = ''
  try {
    const url = await uploadFile(file)
    form.coverImg = url
    if (coverInput.value) coverInput.value.value = ''
  } catch (err) {
    error.value = err?.message || '上传失败'
  }
}

const removeCover = () => {
  form.coverImg = ''
  if (coverInput.value) coverInput.value.value = ''
}

const submit = async () => {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    await createArticle({ ...form, categoryId: Number(form.categoryId) })
    success.value = '文章已创建'
    form.title = ''
    form.content = ''
    form.coverImg = ''
  } catch (err) {
    error.value = err?.message || '创建失败'
  } finally {
    loading.value = false
  }
}

onMounted(loadCategories)
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">发布文章</h1>
      <p class="muted">设置封面、分类与状态，完成发布。</p>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label>标题</label>
          <input v-model.trim="form.title" placeholder="1-10 位字符" />
        </div>
        <div class="field">
          <label>分类</label>
          <select v-model="form.categoryId">
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.categoryName }}</option>
          </select>
        </div>
        <div class="field">
          <label>状态</label>
          <select v-model="form.state">
            <option value="已发布">已发布</option>
            <option value="草稿">草稿</option>
          </select>
        </div>
        <div class="row">
          <label class="button secondary">
            上传封面
            <input ref="coverInput" type="file" hidden accept="image/*" @change="handleCover" />
          </label>
          <span v-if="form.coverImg" class="muted">已就绪</span>
          <button v-if="form.coverImg" class="button ghost" type="button" @click="removeCover">
            删除封面
          </button>
        </div>
        <div class="field">
          <label>正文内容</label>
          <textarea v-model.trim="form.content" placeholder="请输入文章内容..." />
        </div>

        <button class="button" type="submit" :disabled="loading">
          {{ loading ? '发布中...' : '确认发布' }}
        </button>

        <div v-if="error" class="alert">{{ error }}</div>
        <div v-if="success" class="card">{{ success }}</div>
      </form>
    </div>
  </div>
</template>
