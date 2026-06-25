import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as whApi from '@/services/warehouse'

export const useWarehouse = defineStore('warehouse', () => {
  //define state
  const warehouses = ref([])
  const search = ref('')
  const currentPage = ref(1)
  const isFetching = ref(true)
  const total = ref(0)
  const perPage = ref(10)
  const warehouseOptions = ref([])

  let fetchedMaxPage = 1

  //define action
  const fetchWarehouses = async () => {
    isFetching.value = true
    console.log('fetching warehouses with search:', search.value, 'and page:', currentPage.value)

    try {
      const res = await whApi.getWarehouses({ page: currentPage.value, search: search.value })

      warehouses.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      throw error.message
    } finally {
      isFetching.value = false
    }
  }

  const addWarehouse = async (data) => {
    try {
      const res = await whApi.addWarehouse(data)
      fetchWarehouses()
    } catch (error) {
      throw error.message
    }
  }

  const updateWarehouse = async (data) => {
    try {
      const res = await whApi.updateWarehouse(data.id, data)
      fetchWarehouses()
    } catch (error) {
      throw error.message
    }
  }

  const deleteWarehouse = async (id) => {
    try {
      const res = await whApi.deleteWarehouse(id)
      fetchWarehouses()
    } catch (error) {
      throw error.message
    }
  }

  const fetchOptions = async () => {
    try {
      const res = await whApi.getWarehousesOptions()
      warehouseOptions.value = res.data.map((item) => {
        return {
          label: item.warehouseName,
          value: item.id,
        }
      })
    } catch (error) {
      throw error.message
    }
  }

  //define getter
  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    //state
    search,
    currentPage,
    isFetching,
    warehouses,
    total,
    warehouseOptions,

    //action
    fetchWarehouses,
    addWarehouse,
    updateWarehouse,
    deleteWarehouse,
    fetchOptions,

    //computed getter
    totalPages,
    rangeStart,
    rangeEnd,
  }
})
