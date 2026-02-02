import { request, setToken, clearToken } from './http'

export const register = (payload) =>
  request('/user/register', {
    method: 'POST',
    body: new URLSearchParams(payload),
  })

export const login = async (payload) => {
  const token = await request('/user/login', {
    method: 'POST',
    body: new URLSearchParams(payload),
  })
  setToken(token)
  return token
}

export const logout = () => clearToken()

export const getUserInfo = () => request('/user/userInfo')

export const updateUser = (payload) =>
  request('/user/update', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const updateAvatar = (avatarUrl) =>
  request(`/user/updateAvatar?avatarUrl=${encodeURIComponent(avatarUrl)}`, {
    method: 'PATCH',
    json: false,
  })

export const updatePassword = (payload) =>
  request('/user/updatePwd', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
