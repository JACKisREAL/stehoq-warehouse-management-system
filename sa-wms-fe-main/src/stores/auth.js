import { delCookies, getCookies, setCookies, TOKEN_KEY } from '@/plugins/cookies'
import { getLocalStorage, removeLocalStorage, setLocalStorage } from '@/plugins/helper'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as authApi from '@/services/auth'

const USER_KEY = 'wms_user'
const dummyUser = {
  id: 1,
  userNumber: 'USER_01',
  userName: 'mamank skkrtt',
  email: 'mamank@mamank.com',
  phoneNumber: '081234567890',
}

export const useAuth = defineStore('auth', () => {
  //define state
  const user = ref(getLocalStorage(USER_KEY) || undefined)
  const token = ref(getCookies(TOKEN_KEY))

  //define actions
  const login = async (body) => {
    try {
      //call api
      const res = await authApi.login(body)

      const curDate = new Date()
      setCookies(TOKEN_KEY, res.data.token, {
        datetime: curDate.setDate(curDate.getDate() + 7), //set expired in 7 days
      })
      setLocalStorage(USER_KEY, res.data.user)

      user.value = res.data.user
      token.value = getCookies(TOKEN_KEY)
    } catch (error) {
      throw error.message
    }
  }

  const register = async (body) => {
    try {
      //call api
      const res = await authApi.register(body)

      //register api return token, set token and user then redirect user to dashboard
      const curDate = new Date()
      setCookies(TOKEN_KEY, res.data.token, {
        datetime: curDate.setDate(curDate.getDate() + 7), //set expired in 7 days
      })
      setLocalStorage(USER_KEY, res.data.user)

      user.value = res.data.user
      token.value = getCookies(TOKEN_KEY)
    } catch (error) {
      throw error.message
    }
  }

  const logout = async () => {
    try {
      //call api
      await new Promise((resolve) => setTimeout(resolve, 3000))

      delCookies(TOKEN_KEY)
      removeLocalStorage(USER_KEY)
      user.value = undefined
      token.value = undefined
    } catch (error) {
      throw error.message
    }
  }

  //define getters
  const isLoggedIn = computed(() => token.value != undefined)
  console.log('current token: ', token.value)
  const getUser = computed(() => user.value)
  console.log('current user: ', user.value)
  const userInitial = computed(() => {
    if (!user.value) return '?'

    return user.value.userName
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  })

  return {
    isLoggedIn,
    getUser,
    userInitial,
    login,
    register,
    logout,
  }
})
