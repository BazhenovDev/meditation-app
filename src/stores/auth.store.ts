import { defineStore } from 'pinia'
import { ref } from 'vue'
import { AUTH_TOKEN_KEY, USER_INFO_KEY } from '@/constants/profile.constants.ts'
import { api, BASE_API } from '@/services/api.ts'
import type { AuthInterface, RegisterInterface } from '@/interfaces/auth.interface.ts'
import type { UserInterface } from '@/interfaces/user.interface.ts'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const userInfo = ref<UserInterface | null>(null)

  function setToken(authToken: string): void {
    localStorage.setItem(AUTH_TOKEN_KEY, authToken)
    token.value = authToken
  }

  function removeToken(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    token.value = null
    removeUserInfo();
  }

  function getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }

  function setUserInfo(user: UserInterface): void {
    userInfo.value = user
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo.value))
  }

  function removeUserInfo(): void {
    userInfo.value = null
    localStorage.removeItem(USER_INFO_KEY)
  }

  function getUserInfo(): UserInterface | null {
    const user: string | null = localStorage.getItem(USER_INFO_KEY)
    if (!user) return null;
    return JSON.parse(user);
  }

  async function login(body: { username: string; password: string }): Promise<boolean> {
    try {
      const { data } = await api().post<AuthInterface>(BASE_API.login, body)
      if (data.status === 'success' && data.data?.token && data.data?.user) {
        setToken(data.data.token);
        setUserInfo(data.data.user);
        return true;
      } else {
        return false;
      }
    } catch (e) {
      return false;
    }
  }

  async function register(body: { username: string; password: string; email: string }): Promise<boolean> {
    try {
      const { data } = await api().post<RegisterInterface>(BASE_API.register, body)
      if (data.status === 'success' && data.data?.id && data.data?.username && data.data?.email) {
        return true;
      } else {
        console.log(data.message);
        return false;
      }
    } catch (e) {
      if (e instanceof Error) {
        console.log(e.message)
        return false;
      } else {
        console.log('Ошибка', e)
        return false;
      }
    }
  }

  return { removeToken, getToken, login, getUserInfo, token, register }
})
