<template>
  <div class="p-6 flex flex-col gap-8">
    <div class="grid grid-cols-5 gap-4">
      <div v-for="stat in statistic" :key="stat.label" 
           class="bg-white rounded-2xl px-4 py-6 flex flex-col gap-4 shadow-sm border border-gray-50">
        <div class="w-12 h-12 rounded-xl flex items-center justify-center" :style="{ background: stat.bg }">
          <component :is="stat.icon" class="w-6 h-6 text-white" />
        </div>
        <div class="flex flex-col gap-1">
          <p class="text-sm text-gray-500 m-0">{{ stat.label }}</p>
          <p class="text-4xl font-bold text-gray-900 m-0">
            {{ stat.value?.toLocaleString('en-US') || 0 }}
          </p>
        </div>
        <p class="text-xs text-gray-400 m-0 border-t border-gray-100 pt-4">{{ stat.description }}</p>
      </div>
    </div>

    <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div>
          <h3 class="text-lg font-bold text-gray-800 m-0">Asset Stock Distribution</h3>
          <p class="text-sm text-gray-400">Total stock count per asset name</p>
        </div>

        <div class="flex gap-3">
          <select v-model="filters.warehouseId" @change="handleFilterChange" 
                  class="bg-gray-50 border border-gray-200 text-sm rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">All Warehouses</option>
            <option v-for="w in warehouses" :key="w.id" :value="w.id">{{ w.warehouseName }}</option>
          </select>

          <select v-model="filters.binId" @change="handleFilterChange"
                  class="bg-gray-50 border border-gray-200 text-sm rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">All Storage Bins</option>
            <option v-for="b in filteredBins" :key="b.id" :value="b.id">{{ b.storageBinAddress }}</option>
          </select>
        </div>
      </div>

      <div class="min-h-[400px]">
        <apexchart type="bar" height="400" :options="chartOptions" :series="chartSeries" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import VueApexCharts from 'vue3-apexcharts'
import { useDashboard } from '@/stores/dashboard'

// Import Icon-icon Anda
import IconWarehouse from '@/components/icons/IconWarehouse.vue'
import IconBin from '@/components/icons/IconBin.vue'
import IconAsset from '@/components/icons/IconAsset.vue'
import IconSupplier from '@/components/icons/IconSupplier.vue'
import IconUser from '@/components/icons/IconUser.vue'

const apexchart = VueApexCharts
const dashboard = useDashboard()
const { stats, warehouses, storageBins, chartData } = storeToRefs(dashboard)

const filters = reactive({ warehouseId: '', binId: '' })

// Filter dropdown Bin berdasarkan Warehouse
const filteredBins = computed(() => {
  if (!filters.warehouseId) return storageBins.value
  return storageBins.value.filter(b => b.warehouseID === filters.warehouseId)
})

const handleFilterChange = () => {
  dashboard.generateAnalytics(filters)
}

// Konfigurasi ApexCharts
const chartSeries = computed(() => [{
  name: 'Total Stock',
  data: chartData.value.map(d => d.y)
}])

const chartOptions = computed(() => ({
  chart: { type: 'bar', toolbar: { show: false } },
  plotOptions: { 
    bar: { 
      borderRadius: 4, 
      horizontal: true, // Horizontal lebih baik untuk nama asset yang panjang
      columnWidth: '55%'
    } 
  },
  xaxis: { 
    categories: chartData.value.map(d => d.x),
    title: { text: 'Stock Quantity' }
  },
  colors: ['#3b82f6'],
  dataLabels: { enabled: true },
  grid: { borderColor: '#f1f5f9' }
}))

// Statistik Kartu (Berdasarkan kode awal Anda)
const statistic = computed(() => [
  { icon: IconWarehouse, label: 'Total Warehouses', value: stats.value.warehouses, description: 'Active locations', bg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' },
  { icon: IconBin, label: 'Total Storage Bins', value: stats.value.storageBins, description: 'Storage capacity: 87%', bg: 'linear-gradient(135deg, #6366f1, #4338ca)' },
  { icon: IconAsset, label: 'Total Assets', value: stats.value.assets, description: 'Items in inventory', bg: 'linear-gradient(135deg, #06b6d4, #0e7490)' },
  { icon: IconSupplier, label: 'Total Suppliers', value: stats.value.suppliers, description: 'Active partnerships', bg: 'linear-gradient(135deg, #a855f7, #7e22ce)' },
  { icon: IconUser, label: 'Total Users', value: stats.value.users, description: 'System users', bg: 'linear-gradient(135deg, #ec4899, #be185d)' },
])

onMounted(async () => {
  dashboard.fetchStats()
  await dashboard.fetchMasterData()
})
</script>