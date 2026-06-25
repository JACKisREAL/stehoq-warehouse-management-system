import axios from 'axios'

import { getCookies, delCookies } from './cookies'
import { TOKEN_KEY } from './cookies'

const baseURL = import.meta.env.VITE_APP_BASE_URL

const baseApi = axios.create({
  baseURL,
})

baseApi.interceptors.request.use(
  (config) => {
    const token = getCookies(TOKEN_KEY)
    if (token) config.headers.Authorization = `Bearer ${token}`
    else {
      delCookies(TOKEN_KEY)
      delete config.headers.Authorization
    }
    return config
  },
  (error) => {
    throw error
  },
)

baseApi.interceptors.response.use(
  (response) => response.data,
  (error) => {
    switch (error.response.status) {
      case 401:
        delCookies(TOKEN_KEY)
        break
      default:
        break
    }
    throw error?.response?.data ?? error
  },
)

export { baseApi }
