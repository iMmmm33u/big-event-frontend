<script setup>
import { onMounted, reactive, ref } from 'vue'
import {
  addCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from '../api/category'

const categories = ref([])
const loading = ref(false)
const error = ref('')
const form = reactive({
  categoryName: '',
  categoryAlias: '',
})
const editingId = ref(null)
const editForm = reactive({
  categoryName: '',
  categoryAlias: '',
})

const loadCategories = async () => {
  loading.value = true
  error.value = ''
  try {
    categories.value = await listCategories()
  } catch (err) {
    error.value = err?.message || '分类获取失败'
  } finally {
    loading.value = false
  }
}

const submit = async () => {
  error.value = ''
  try {
    await addCategory({ ...form })
    form.categoryName = ''
    form.categoryAlias = ''
    await loadCategories()
  } catch (err) {
    error.value = err?.message || '创建失败'
  }
}

const startEdit = (category) => {
  editingId.value = category.id
  editForm.categoryName = category.categoryName
  editForm.categoryAlias = category.categoryAlias
}

const cancelEdit = () => {
  editingId.value = null
}

const saveEdit = async (id) => {
  error.value = ''
  try {
    await updateCategory({ id, ...editForm })
    editingId.value = null
    await loadCategories()
  } catch (err) {
    error.value = err?.message || '更新失败'
  }
}

const remove = async (id) => {
  error.value = ''
  try {
    await deleteCategory(id)
    await loadCategories()
  } catch (err) {
    error.value = err?.message || '删除失败'
  }
}

onMounted(loadCategories)
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="section-title">分类管理</h1>
      <p class="muted">维护文章分类，保持结构统一。</p>
    </div>

    <div class="card">
      <h2 class="section-title">新增分类</h2>
      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label>分类名称</label>
          <input v-model.trim="form.categoryName" placeholder="前端" />
        </div>
        <div class="field">
          <label>分类别名</label>
          <input v-model.trim="form.categoryAlias" placeholder="fe" />
        </div>
        <button class="button" type="submit">创建</button>
      </form>
    </div>

    <div class="card">
      <h2 class="section-title">分类列表</h2>
      <div v-if="loading">加载中...</div>
      <div v-if="error" class="alert">{{ error }}</div>
      <table v-if="!loading" class="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>别名</th>
            <th style="width: 220px;">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in categories" :key="item.id">
            <td>
              <div v-if="editingId === item.id">
                <input v-model.trim="editForm.categoryName" />
              </div>
              <RouterLink v-else :to="`/app/categories/${item.id}`">{{ item.categoryName }}</RouterLink>
            </td>
            <td>
              <div v-if="editingId === item.id">
                <input v-model.trim="editForm.categoryAlias" />
              </div>
              <span v-else>{{ item.categoryAlias }}</span>
            </td>
            <td>
              <div class="row">
                <button
                  v-if="editingId !== item.id"
                  class="button secondary"
                  type="button"
                  @click="startEdit(item)"
                >
                  编辑
                </button>
                <button
                  v-else
                  class="button"
                  type="button"
                  @click="saveEdit(item.id)"
                >
                  保存
                </button>
                <button
                  v-if="editingId === item.id"
                  class="button ghost"
                  type="button"
                  @click="cancelEdit"
                >
                  取消
                </button>
                <button class="button danger" type="button" @click="remove(item.id)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
