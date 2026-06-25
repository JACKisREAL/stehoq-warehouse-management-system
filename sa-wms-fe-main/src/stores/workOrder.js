import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as workOrderApi from '@/services/workOrder'

export const useWorkOrder = defineStore('workOrder', () => {
  const workOrders = ref([])
  const search = ref('')
  const selectedStatus = ref('')
  const selectedType = ref('')
  const currentPage = ref(1)
  const isFetching = ref(true)
  const total = ref(0)
  const perPage = ref(10)

  const fetchWorkOrders = async () => {
    isFetching.value = true
    try {
      const res = await workOrderApi.getWorkOrders({
        page: currentPage.value,
        limit: perPage.value,
        search: search.value,
        status: selectedStatus.value,
        category: selectedType.value,
      })
      workOrders.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      throw new Error(error.message, { cause: error })
    } finally {
      isFetching.value = false
    }
  }

  const addWorkOrder = async (data) => {
    try {
      await workOrderApi.addWorkOrder(data)
      await fetchWorkOrders()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const updateWorkOrder = async (data) => {
    try {
      await workOrderApi.updateWorkOrder(data.id, data)
      await fetchWorkOrders()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const deleteWorkOrder = async (id) => {
    try {
      await workOrderApi.deleteWorkOrder(id)
      await fetchWorkOrders()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const printLabel = async (id) => {
    try {
      const res = await workOrderApi.printLabel({ woID: id })

      const blob = res instanceof Blob
        ? res
        : new Blob([res], { type: 'application/pdf' })

      const url = window.URL.createObjectURL(blob)
      window.open(url)

      setTimeout(() => window.URL.revokeObjectURL(url), 1000)
    } catch (error) {
      let message = 'Failed to print label'

      if (error?.response?.data instanceof Blob) {
        const text = await error.response.data.text()
        try {
          const json = JSON.parse(text)
          message = json.message || message
        } catch {
          message = text
        }
      } else {
        message =
          error?.response?.data?.message ||
          error?.message ||
          message
      }

      throw new Error(message, { cause: error })
    }
  }

  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    workOrders,
    search,
    selectedStatus,
    selectedType,
    currentPage,
    isFetching,
    total,
    perPage,
    fetchWorkOrders,
    addWorkOrder,
    updateWorkOrder,
    deleteWorkOrder,
    printLabel,
    totalPages,
    rangeStart,
    rangeEnd,
  }
})