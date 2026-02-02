import { request } from './http'

export const addCategory = (payload) =>
  request('/category/add', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const listCategories = () => request('/category/list')

export const getCategoryDetail = (id) => request(`/category/detail?id=${id}`)

export const updateCategory = (payload) =>
  request('/category/update', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteCategory = (id) =>
  request(`/category/delete?id=${id}`, {
    method: 'DELETE',
  })
