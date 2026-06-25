import { baseApi } from '@/plugins/api'

const getWorkOrders = async (params) => baseApi.get('/work-orders', { params })
const addWorkOrder = async (data) => baseApi.post('/work-orders', data)
const updateWorkOrder = async (id, data) => baseApi.put(`/work-orders/${id}`, data)
const deleteWorkOrder = async (id) => baseApi.delete(`/work-orders/${id}`)
const printLabel = async (data) =>
  baseApi.post('/work-orders/print', data, {
    responseType: 'blob', 
  })

export { getWorkOrders, addWorkOrder, updateWorkOrder, deleteWorkOrder, printLabel }