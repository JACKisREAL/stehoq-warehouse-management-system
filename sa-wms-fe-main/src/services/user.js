import { baseApi } from '@/plugins/api'

const getUsers = async (params) => baseApi.get('/users', { params }) // params: { page, search }
const addUser = async (data) => baseApi.post('/users', data)
const updateUser = async (id, data) => baseApi.put(`/users/${id}`, data)
const deleteUser = async (id) => baseApi.delete(`/users/${id}`)

export { getUsers, addUser, updateUser, deleteUser }