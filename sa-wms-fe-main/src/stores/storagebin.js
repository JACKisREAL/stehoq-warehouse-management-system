import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as binApi from '@/services/storagebin'

export const useStorageBin = defineStore('storagebin', () => {
  // --- STATE ---
  const bins = ref([])
  const search = ref('')
  const currentPage = ref(1)
  const isFetching = ref(false)
  const total = ref(0)
  const perPage = ref(10)

  // Filter state
  const selectedWarehouse = ref('')
  const selectedCategory = ref('')

  // --- ACTIONS ---

  // Ambil Data dari API
  const fetchBins = async () => {
    isFetching.value = true

    try {
      const res = await binApi.getBins({
        page: currentPage.value,
        limit: perPage.value,
        search: search.value,
        warehouse_id: selectedWarehouse.value,
        category: selectedCategory.value,
      })

      // Sinkronisasi dengan struktur BE: { rows, total, totalPages }
      bins.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      console.error('Gagal fetch storage bins:', error)
    } finally {
      isFetching.value = false
    }
  }

  // Tambah Bin
  const addBin = async (payload) => {
    try {
      await binApi.addBin(payload)
      await fetchBins() // Refresh list
    } catch (error) {
      throw error.error
    }
  }

  // Update Bin
  const updateBin = async (payload) => {
    try {
      await binApi.updateBin(payload.id, payload)
      await fetchBins() // Refresh list
    } catch (error) {
      throw error.error
    }
  }

  // Delete Bin
  const deleteBin = async (id) => {
    try {
      await binApi.deleteBin(id)
      await fetchBins() // Refresh list
    } catch (error) {
      throw error.error
    }
  }

  // --- GETTERS ---
  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    bins,
    search,
    currentPage,
    isFetching,
    selectedWarehouse,
    selectedCategory,
    total,
    fetchBins,
    addBin,
    updateBin,
    deleteBin,
    totalPages,
    rangeStart,
    rangeEnd,
  }
})
