import { baseApi } from '@/plugins/api'

// Mengambil data (sesuai SupplierController.getAll)
const getSuppliers = async (params) => baseApi.get('/suppliers', { params })

// Menambah data (sesuai SupplierController.createSupplier)
const addSupplier = async (data) => baseApi.post('/suppliers', data)

// Update data (sesuai SupplierController.update)
const updateSupplier = async (id, data) => baseApi.put(`/suppliers/${id}`, data)

// Hapus data (sesuai SupplierController.delete)
const deleteSupplier = async (id) => baseApi.delete(`/suppliers/${id}`)

export { getSuppliers, addSupplier, updateSupplier, deleteSupplier }