import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as supplierApi from '@/services/supplier'

export const useSupplier = defineStore('supplier', () => {
  const suppliers = ref([])
  const search = ref('')
  const selectedCategory = ref('')
  const currentPage = ref(1)
  const isFetching = ref(false)
  const total = ref(0)
  const perPage = ref(10)

  const fetchSuppliers = async () => {
    isFetching.value = true
    try {
      // BE menerima params: page, limit, search
      const res = await supplierApi.getSuppliers({
        page: currentPage.value,
        search: search.value,
        category: selectedCategory.value,
      })

      suppliers.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      console.error('Error BE:', error)
    } finally {
      isFetching.value = false
    }
  }

  const addSupplier = async (data) => {
    try {
      await supplierApi.addSupplier(data)
      fetchSuppliers()
    } catch (error) {
      throw error
    }
  }

  const updateSupplier = async (data) => {
    try {
      await supplierApi.updateSupplier(data.id, data)
      fetchSuppliers()
    } catch (error) {
      throw error
    }
  }

  const deleteSupplier = async (id) => {
    try {
      await supplierApi.deleteSupplier(id)
      fetchSuppliers()
    } catch (error) {
      throw error
    }
  }

  // Getters untuk UI Pagination
  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    suppliers,
    search,
    selectedCategory,
    currentPage,
    isFetching,
    total,
    fetchSuppliers,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    totalPages,
    rangeStart,
    rangeEnd,
  }
})
