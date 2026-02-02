const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

export const getToken = () => localStorage.getItem('token') || ''
export const setToken = (token) => localStorage.setItem('token', token)
export const clearToken = () => localStorage.removeItem('token')

const isFormData = (body) => typeof FormData !== 'undefined' && body instanceof FormData
const isUrlEncoded = (body) => typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams

const translateMessage = (message) => {
  if (!message) return '请求失败'
  const map = {
    Unauthorized: '未登录或登录已过期',
    'Request failed': '请求失败',
    'Failed to fetch': '网络异常，请检查后端服务',
    'NetworkError when attempting to fetch resource.': '网络异常，请检查后端服务',
  }
  return map[message] || message
}

export const request = async (path, options = {}) => {
  const headers = { ...(options.headers || {}) }
  const hasBody = options.body !== undefined && options.body !== null
  const bodyIsForm = hasBody && isFormData(options.body)
  const bodyIsUrlEncoded = hasBody && isUrlEncoded(options.body)

  if (bodyIsUrlEncoded) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded'
  } else if (!bodyIsForm && options.json !== false && hasBody) {
    headers['Content-Type'] = 'application/json'
  }

  const token = getToken()
  if (token) headers.Authorization = token

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  if (response.status === 401) {
    clearToken()
    throw new Error(translateMessage('Unauthorized'))
  }

  const payload = await response.json().catch(() => ({}))

  if (typeof payload?.code !== 'undefined') {
    if (payload.code !== 0) throw new Error(translateMessage(payload.message || 'Request failed'))
    return payload.data
  }

  if (!response.ok) throw new Error(translateMessage(payload?.message || response.statusText))
  return payload
}
