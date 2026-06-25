import { baseApi } from '@/plugins/api'

const getTransactionReport = () => baseApi.get('/reports/transactions')
const exportTransactionReport = (params) =>
  baseApi.get('/reports/transactions/download', { params, responseType: 'blob' })

export { exportTransactionReport, getTransactionReport }
