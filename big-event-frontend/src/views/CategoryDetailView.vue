<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategoryDetail } from '../api/category'

const route = useRoute()
const router = useRouter()
const detail = ref(null)
const error = ref('')
const loading = ref(false)

const loadDetail = async () => {
  const id = route.params.id
  if (!id) return
  loading.value = true
  error.value = ''
  try {
    detail.value = await getCategoryDetail(id)
  } catch (err) {
    error.value = err?.message || '分类详情获取失败'
  } finally {
    loading.value = false
  }
}

const back = () => router.push('/app/categories')

onMounted(loadDetail)
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">分类详情</h1>
      <p class="muted">查看分类的详细信息。</p>
    </div>

    <div class="card">
      <div v-if="loading">加载中...</div>
      <div v-if="error" class="alert">{{ error }}</div>

      <div v-if="detail" class="form">
        <div class="field">
          <label>分类名称</label>
          <div>{{ detail.categoryName }}</div>
        </div>
        <div class="field">
          <label>分类别名</label>
          <div>{{ detail.categoryAlias }}</div>
        </div>
        <div class="field">
          <label>创建时间</label>
          <div>{{ detail.createTime }}</div>
        </div>
        <div class="field">
          <label>更新时间</label>
          <div>{{ detail.updateTime }}</div>
        </div>
        <button class="button secondary" type="button" @click="back">返回列表</button>
      </div>
    </div>
  </div>
</template>
