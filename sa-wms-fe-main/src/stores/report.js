import * as reportApi from '@/services/report'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReportStore = defineStore('report', () => {
  const reports = ref([])
  const isLoading = ref(false)

  const fetchReports = async (params = {}) => {
    isLoading.value = true

    try {
      const res = await reportApi.getTransactionReport()
      reports.value = res.data.data || res.data
    } catch (error) {
      console.error('Gagal mengambil data report:', error)
    } finally {
      isLoading.value = false
    }
  }

  const exportTransactionReport = async (params) => {
    try {
      const res = await reportApi.exportTransactionReport(params)

      const blob = res instanceof Blob ? res : new Blob([res], { type: 'text/csv' })

      const url = window.URL.createObjectURL(blob)
      window.open(url)

      setTimeout(() => window.URL.revokeObjectURL(url), 1000)
    } catch (error) {
      console.error('Gagal mengekspor report:', error)
    }
  }

  return {
    reports,
    isLoading,
    fetchReports,
    exportTransactionReport,
  }
})
