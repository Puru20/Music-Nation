import { api } from './apiClient'

const ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
  me: '/auth/me',
} as const

export type LoginPayload = {
  username?: string
  email?: string
  password: string
}

export type RegisterPayload = {
  username?: string
  name?: string
  email: string
  password: string
  role?: string
}

export const authService = {
  login: (payload: LoginPayload) => api.post(ENDPOINTS.login, payload).then((r) => r.data),
  register: (payload: RegisterPayload) => api.post(ENDPOINTS.register, payload).then((r) => r.data),
  logout: () => api.post(ENDPOINTS.logout).then((r) => r.data),
  getCurrentUser: () => api.get(ENDPOINTS.me).then((r) => r.data),
}

