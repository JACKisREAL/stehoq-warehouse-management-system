import { baseApi } from '@/plugins/api'

const getWoProcess = async (id, params) => baseApi.get(`/work-orders/${id}/process`, { params }) // params: {category}
const scanLabel = async (id, params, data) =>
  baseApi.post(`/work-orders/${id}/scan`, data, { params }) // data: { labelCode }, params: { category }

export { getWoProcess, scanLabel }
