import { baseApi } from '@/plugins/api'


export const stats = async () => baseApi.get('/dashboard/stats')

export const getWarehouses = async () => baseApi.get('/warehouses')
export const getStorageBins = async () => baseApi.get('/storage-bins')
export const getAssets = async () => baseApi.get('/assets')