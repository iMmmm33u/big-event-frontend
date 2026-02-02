<script setup>
import { onMounted, reactive, ref } from 'vue'
import { deleteArticle, listArticles } from '../api/article'
import { listCategories } from '../api/category'

const filters = reactive({
  pageNum: 1,
  pageSize: 10,
  categoryId: '',
  state: '',
})
const loading = ref(false)
const error = ref('')
const result = ref({ total: 0, items: [] })
const categories = ref([])

const loadCategories = async () => {
  categories.value = await listCategories()
}

const loadArticles = async () => {
  loading.value = true
  error.value = ''
  try {
    result.value = await listArticles({ ...filters })
  } catch (err) {
    error.value = err?.message || '文章获取失败'
  } finally {
    loading.value = false
  }
}

const remove = async (id) => {
  if (!window.confirm('确认删除该文章吗？')) return
  error.value = ''
  try {
    await deleteArticle(id)
    await loadArticles()
  } catch (err) {
    error.value = err?.message || '删除失败'
  }
}

const resetFilters = () => {
  filters.pageNum = 1
  filters.categoryId = ''
  filters.state = ''
  loadArticles()
}

const nextPage = () => {
  if (filters.pageNum * filters.pageSize >= result.value.total) return
  filters.pageNum += 1
  loadArticles()
}

const prevPage = () => {
  if (filters.pageNum === 1) return
  filters.pageNum -= 1
  loadArticles()
}

onMounted(async () => {
  await loadCategories()
  await loadArticles()
})
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">文章管理</h1>
      <p class="muted">支持筛选、分页与状态查看。</p>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="loadArticles">
        <div class="row">
          <div class="field" style="flex: 1; min-width: 200px;">
            <label>分类</label>
            <select v-model="filters.categoryId">
              <option value="">全部</option>
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.categoryName }}</option>
            </select>
          </div>
          <div class="field" style="flex: 1; min-width: 200px;">
            <label>状态</label>
            <select v-model="filters.state">
              <option value="">全部</option>
              <option value="已发布">已发布</option>
              <option value="草稿">草稿</option>
            </select>
          </div>
          <div class="field" style="width: 120px;">
            <label>每页数量</label>
            <input v-model.number="filters.pageSize" type="number" min="1" max="50" />
          </div>
        </div>

        <div class="row">
          <button class="button" type="submit">应用筛选</button>
          <button class="button secondary" type="button" @click="resetFilters">重置</button>
        </div>
      </form>
    </div>

    <div class="card">
      <div v-if="loading">加载中...</div>
      <div v-if="error" class="alert">{{ error }}</div>
      <table v-if="!loading" class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>标题</th>
            <th>状态</th>
            <th style="width: 180px;">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in result.items" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.title }}</td>
            <td><span class="badge">{{ item.state || '未知' }}</span></td>
            <td>
              <div class="row">
                <RouterLink class="button secondary" :to="`/app/articles/${item.id}/edit`">
                  编辑
                </RouterLink>
                <button class="button danger" type="button" @click="remove(item.id)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="row" style="margin-top: 16px;">
        <button class="button secondary" type="button" @click="prevPage">上一页</button>
        <span class="muted">
          第 {{ filters.pageNum }} / {{ Math.ceil(result.total / filters.pageSize) || 1 }} 页
        </span>
        <button class="button secondary" type="button" @click="nextPage">下一页</button>
      </div>
    </div>
  </div>
</template>
