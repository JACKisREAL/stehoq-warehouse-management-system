import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as assetApi from '@/services/asset'

export const ASSET_CATEGORIES = Object.freeze([
  { value: 'Large Asset', label: 'Large Asset' },
  { value: 'Medium Asset', label: 'Medium Asset' },
  { value: 'Small Asset', label: 'Small Asset' },
])

export const useAsset = defineStore('asset', () => {
  const assets = ref([])
  const search = ref('')
  const currentPage = ref(1)
  const isFetching = ref(true)
  const total = ref(0)
  const perPage = ref(10)
  const filterCategory = ref('')
  const assetOptions = ref([])

  const fetchAssets = async () => {
    isFetching.value = true

    try {
      const res = await assetApi.getAssets({
        page: currentPage.value,
        search: search.value,
        category: filterCategory.value || undefined,
      })
      assets.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      throw new Error(error.message, { cause: error })
    } finally {
      isFetching.value = false
    }
  }

  const addAsset = async (data) => {
    try {
      await assetApi.addAsset({
        ...data,
        supplierID: data.supplierID || null,
        remarks: data.remarks || null,
      })
      fetchAssets()
    } catch (error) {
      throw new Error(error.error, { cause: error })
    }
  }

  const updateAsset = async (data) => {
    try {
      await assetApi.updateAsset(data.id, {
        ...data,
        supplierID: data.supplierID || null,
        remarks: data.remarks || null,
      })
      fetchAssets()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const deleteAsset = async (id) => {
    try {
      await assetApi.deleteAsset(id)
      fetchAssets()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const fetchOptions = async () => {
    try {
      const res = await assetApi.getAssetOptions()
      assetOptions.value = res.data.map((item) => {
        return {
          label: item.assetName,
          value: item.id,
        }
      })
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    assets,
    search,
    currentPage,
    isFetching,
    total,
    perPage,
    filterCategory,
    assetOptions,

    fetchAssets,
    addAsset,
    updateAsset,
    deleteAsset,
    fetchOptions,

    totalPages,
    rangeStart,
    rangeEnd,
  }
})
