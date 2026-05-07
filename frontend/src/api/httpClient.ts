import axios from 'axios'

export const AUTH_EVENT = 'auth:unauthorized'

const baseURL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export const httpClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(AUTH_EVENT))
    }
    return Promise.reject(error)
  },
)
