import axios, { AxiosError, type AxiosInstance } from 'axios'

// Backend uses JWT stored in HTTP-only cookies.
// Axios must always include credentials for cookie-based auth.
axios.defaults.withCredentials = true

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.toString().trim() || 'https://music-nation-backend.onrender.com/api'

export const api: AxiosInstance = axios.create({
  baseURL,
  withCredentials: true,
})

export type ApiErrorShape = {
  message?: string
  error?: string
}

export function getApiErrorMessage(err: unknown): string {
  if (!err) return 'Something went wrong.'

  const axiosErr = err as AxiosError<ApiErrorShape>
  if (axiosErr.response?.data) {
    const payload = axiosErr.response.data
    if (typeof payload === 'string') return payload
    return payload.message || payload.error || axiosErr.message
  }

  if (axiosErr.message) return axiosErr.message
  return 'Something went wrong.'
}

