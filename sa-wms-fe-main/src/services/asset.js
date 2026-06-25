import { baseApi } from '@/plugins/api'

const getAssets = async (params) => baseApi.get('/assets', { params })
const addAsset = async (data) => baseApi.post('/assets', data)
const updateAsset = async (id, data) => baseApi.put(`/assets/${id}`, data)
const deleteAsset = async (id) => baseApi.delete(`/assets/${id}`)
const getAssetOptions = async () => baseApi.get('/assets/options')

export { getAssets, addAsset, updateAsset, deleteAsset, getAssetOptions }
