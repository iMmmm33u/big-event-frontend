import { request } from './http'

export const createArticle = (payload) =>
  request('/article', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const getArticleDetail = (id) => request(`/article/detail?id=${id}`)

export const updateArticle = (payload) =>
  request('/article', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteArticle = (id) =>
  request(`/article?id=${id}`, {
    method: 'DELETE',
  })

export const listArticles = (params = {}) => {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.append(key, value)
  })
  const suffix = query.toString()
  return request(`/article${suffix ? `?${suffix}` : ''}`)
}
