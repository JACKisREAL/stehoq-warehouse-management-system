import { baseApi } from '@/plugins/api'

// Mengambil data bins dengan params (page, limit, search, warehouse_id, category)
export const getBins = async (params) => baseApi.get('/storage-bins', { params })

// Menambah bin baru
export const addBin = async (data) => baseApi.post('/storage-bins', data)

// Update data bin berdasarkan ID
export const updateBin = async (id, data) => baseApi.put(`/storage-bins/${id}`, data)

// Hapus bin
export const deleteBin = async (id) => baseApi.delete(`/storage-bins/${id}`)
