import * as processApi from '@/services/woProcess'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useWoProcess = defineStore('woProcess', () => {
  // --- STATE ---
  const wo = ref({})
  const processes = ref([])
  const isFetching = ref(false)
  const totalScanned = ref(0)

  // --- ACTION ---
  const getWoProcess = async (id, category) => {
    isFetching.value = true

    try {
      const res = await processApi.getWoProcess(id, { category: category })

      wo.value = res.data.workOrder
      processes.value = res.data.scanned
      totalScanned.value = res.data.scanned.filter((p) => p.scannedAt != null).length
    } catch (error) {
      throw error.message || 'Failed to fetch work order process with unknown error'
    } finally {
      isFetching.value = false
    }
  }

  const scanLabel = async (labelCode) => {
    try {
      console.log('labelCode', labelCode)
      console.log('woID', wo.value.id)
      console.log('category', wo.value.category)

      const res = await processApi.scanLabel(
        wo.value.id,
        { category: wo.value.category },
        { labelCode: labelCode },
      )

      getWoProcess(wo.value.id, wo.value.category)
    } catch (error) {
      throw error.message || 'Failed to scan label with unknown error'
    }
  }

  return {
    wo,
    processes,
    isFetching,
    totalScanned,

    getWoProcess,
    scanLabel,
  }
})
