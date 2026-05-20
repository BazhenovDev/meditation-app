import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store.ts'

export const BASE_API = {
  meditations: 'meditations',
  login: 'auth/login',
  register: 'auth/register',
  setState: 'stats',
}

export function api() {
  const authStore = useAuthStore();
  return axios.create({
    baseURL: 'http://localhost:3000/api/',
    timeout: 1000,
    headers: {
      Authorization: `Bearer ${authStore.getToken() ?? ''}`,
    }
  })
}

