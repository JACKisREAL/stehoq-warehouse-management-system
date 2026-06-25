import { defineStore } from 'pinia'
import * as dashboardApi from '@/services/dashboard'
import { ref } from 'vue'

export const useDashboard = defineStore('dashboard', () => {
  const stats = ref({ users: 0, suppliers: 0, assets: 0, storageBins: 0, warehouses: 0 })
  const warehouses = ref([])
  const storageBins = ref([])
  const assetsList = ref([]) // Master data untuk lookup nama asset
  const chartData = ref([])

  // 1. Ambil data statistik kotak atas
  const fetchStats = async () => {
    const res = await dashboardApi.stats()
    stats.value = res.total
  }

  // 2. Ambil semua data dari DB untuk diolah di FE
  const fetchMasterData = async () => {
    try {
      const [resW, resB, resA] = await Promise.all([
        dashboardApi.getWarehouses(),
        dashboardApi.getStorageBins(),
        dashboardApi.getAssets()
      ])
      
      warehouses.value = resW.data || resW
      storageBins.value = resB.data || resB
      assetsList.value = resA.data || resA
      
      generateAnalytics() // Hitung data chart pertama kali
    } catch (error) {
      console.error("Gagal memuat data dashboard:", error)
    }
  }

  // 3. Logika perhitungan stock per Nama Asset
  const generateAnalytics = (filters = { warehouseId: '', binId: '' }) => {
    let bins = storageBins.value

    // Filter berdasarkan Warehouse
    if (filters.warehouseId) {
      bins = bins.filter(b => b.warehouseID === filters.warehouseId)
    }
    // Filter berdasarkan Storage Bin
    if (filters.binId) {
      bins = bins.filter(b => b.id === filters.binId)
    }

    // Grouping: Hitung berapa kali Asset ID muncul di Storage Bin
    const counts = bins.reduce((acc, bin) => {
      const id = bin.assetAllocation // ID Asset dari tabel storage_bins
      if (!id) return acc

      // Cari Nama Asset berdasarkan ID
      const asset = assetsList.value.find(a => a.id === id)
      const name = asset ? asset.assetName : 'Unknown Asset'

      acc[name] = (acc[name] || 0) + 1
      return acc
    }, {})

    // Format ke standar ApexCharts
    chartData.value = Object.keys(counts).map(name => ({
      x: name,
      y: counts[name]
    }))
  }

  return {
    stats, warehouses, storageBins, chartData,
    fetchStats, fetchMasterData, generateAnalytics
  }
})