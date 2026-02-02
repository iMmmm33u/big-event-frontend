import { request } from './http'

export const uploadFile = (file) => {
  const form = new FormData()
  form.append('file', file)
  return request('/upload', {
    method: 'POST',
    body: form,
    json: false,
  })
}
