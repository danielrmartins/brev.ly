import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3333',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const listUrls = async () => {
  const res = await api.get('/urls')
  return res.data
}
export const createUrl = (payload: { originalUrl: string; slug: string }) =>
  api.post('/urls', payload)
export const deleteUrl = (slug: string) => api.delete(`/urls/${slug}`)
export const incrementAccess = async (slug: string) => {
  const res = await api.patch(`/urls/${slug}/access-count`)
  return res.data
}
export const exportCsv = async () => {
  const res = await api.post('/urls/export')
  return res.data
}