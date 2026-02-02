<script setup>
import { onMounted, ref } from 'vue'
import { listCategories } from '../api/category'
import { listArticles } from '../api/article'

const stats = ref({ categories: 0, articles: 0 })
const loading = ref(true)

const loadStats = async () => {
  loading.value = true
  try {
    const [categories, articles] = await Promise.all([
      listCategories(),
      listArticles({ pageNum: 1, pageSize: 1 }),
    ])
    stats.value = {
      categories: categories?.length || 0,
      articles: articles?.total || 0,
    }
  } finally {
    loading.value = false
  }
}

onMounted(loadStats)
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">欢迎来到文件管理控制台</h1>
      <p class="muted">在一个地方完成内容的创建、整理与发布。</p>
      <div class="row">
        <span class="badge">已接入登录</span>
        <span class="badge">支持文件上传</span>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="section-title">分类</h2>
        <p class="muted">统一管理分类，保持内容结构清晰。</p>
        <p v-if="loading">加载中...</p>
        <p v-else class="section-title">{{ stats.categories }}</p>
        <RouterLink class="button secondary" to="/app/categories">管理分类</RouterLink>
      </div>
      <div class="card">
        <h2 class="section-title">文章</h2>
        <p class="muted">支持草稿与发布状态，便于追踪。</p>
        <p v-if="loading">加载中...</p>
        <p v-else class="section-title">{{ stats.articles }}</p>
        <RouterLink class="button secondary" to="/app/articles">查看文章</RouterLink>
      </div>
    </div>
  </div>
</template>
