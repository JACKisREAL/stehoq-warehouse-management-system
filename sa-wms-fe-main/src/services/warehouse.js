import { baseApi } from '@/plugins/api'

const getWarehouses = async (params) => baseApi.get('/warehouses', { params }) //params: { page, search }
const addWarehouse = async (data) => baseApi.post('/warehouses', data) //data: { warehouseName, remarks }
const updateWarehouse = async (id, data) => baseApi.put(`/warehouses/${id}`, data) //data: { warehouseName, remarks }
const deleteWarehouse = async (id) => baseApi.delete(`/warehouses/${id}`)
const getWarehousesOptions = async () => baseApi.get('/warehouses/options')

export { getWarehouses, addWarehouse, updateWarehouse, deleteWarehouse, getWarehousesOptions }
