import { baseApi } from '@/plugins/api'

const login = async (body) => baseApi.post('/auth/login', body)
const register = async (body) => baseApi.post('/auth/register', body)

export { login, register }
