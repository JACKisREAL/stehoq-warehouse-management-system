<template>
  <div class="flex flex-col gap-6">
    <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div
        class="flex flex-col md:flex-row items-end gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200"
      >
        <div class="flex-1 w-full">
          <label class="block text-xs font-semibold text-gray-600 mb-1">Start Date</label>
          <input
            type="date"
            v-model="filters.startDate"
            class="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <div class="flex-1 w-full">
          <label class="block text-xs font-semibold text-gray-600 mb-1">End Date</label>
          <input
            type="date"
            v-model="filters.endDate"
            class="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <button
          class="flex items-center gap-1.5 px-4 py-2 text-white text-sm font-semibold rounded-lg transition border-none"
          :class="[
            filters.startDate == '' || filters.endDate == ''
              ? 'opacity-50 cursor-not-allowed bg-gray-400'
              : 'cursor-pointer bg-primary hover:bg-primary-dark',
          ]"
          @click="exportToExcel"
          :disabled="filters.startDate == '' || filters.endDate == ''"
        >
          Download Report
        </button>
      </div>
    </div>

    <div
      class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]"
    >
      <div class="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
        <span class="text-sm font-bold text-gray-700">List Data Report</span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-[13px]">
          <thead class="bg-gray-50 text-gray-600 font-semibold uppercase text-[11px]">
            <tr>
              <th class="px-4 py-4 border-b border-gray-100">WO Number</th>
              <th class="px-4 py-4 border-b border-gray-100">Category</th>
              <th class="px-4 py-4 border-b border-gray-100">Warehouse</th>
              <th class="px-4 py-4 border-b border-gray-100">Asset Name</th>
              <th class="px-4 py-4 border-b border-gray-100">Label Code</th>
              <th class="px-4 py-4 border-b border-gray-100">Scanned At</th>
              <th class="px-4 py-4 border-b border-gray-100">Scanned By</th>
              <th class="px-4 py-4 border-b border-gray-100">Stock</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-if="isLoading">
              <td colspan="11" class="text-center py-10 text-gray-400 italic">
                Loading report data...
              </td>
            </tr>
            <tr v-else-if="reports.length === 0">
              <td colspan="11" class="text-center py-10 text-gray-400">
                No transaction data found in database.
              </td>
            </tr>
            <tr
              v-for="(report, index) in reports"
              :key="index"
              class="hover:bg-gray-50 transition-colors text-center"
            >
              <td class="px-4 py-3.5 font-bold text-primary">{{ report.workOrderNumber }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="inline-flex items-center px-2.5 py-0.75 rounded-full text-xs font-medium text-white"
                  :class="report.category === 'Inbound' ? 'bg-green-600' : 'bg-primary-dark'"
                >
                  {{ report.category }}
                </span>
              </td>
              <td class="px-4 py-3.5">{{ report.warehouseName }}</td>
              <td class="px-4 py-3.5 font-medium">{{ report.assetName }}</td>
              <td class="px-4 py-3.5">{{ report.supplierName ?? '-' }}</td>
              <td class="px-4 py-3.5 font-mono text-gray-700">{{ report.labelCode }}</td>
              <td class="px-4 py-3.5 text-gray-500">{{ formatDate(report.scannedAt) }}</td>
              <td class="px-4 py-3.5">{{ report.scannedBy }}</td>
              <td class="px-4 py-3.5 font-bold">{{ report.updatedStock }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 bg-amber-50 border-t border-amber-100">
        <p class="text-[11px] text-amber-700 m-0">
          * Notes: Data pada report transaction tidak dapat diubah (edit) ataupun dihapus.
        </p>
      </div>
    </div>

    <!-- Download Loading Modal -->
    <base-modal v-model="isDownloading" width="480px" :closeable="false">
      <div class="flex relative min-h-60 items-center justify-center">
        <span
          class="w-60 h-60 absolute border-10 border-primary-dark border-t-primary rounded-full animate-spin"
        ></span>
        <p class="text-md text-gray-900 m-0">Downloading Report...</p>
      </div>
    </base-modal>
  </div>
</template>

<script setup>
import BaseModal from '@/components/BaseModal.vue'
import { formatDate } from '@/plugins/helper'
import { useReportStore } from '@/stores/report'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { toast } from 'vue3-toastify'

const store = useReportStore()
const { reports, isLoading } = storeToRefs(store)

const isDownloading = ref(false)
const filters = ref({
  startDate: '',
  endDate: '',
})

const exportToExcel = async () => {
  isDownloading.value = true

  try {
    await store.exportTransactionReport(filters.value)

    toast('Berhasil Download Report', {
      theme: 'light',
      type: 'success',
      dangerouslyHTMLString: true,
      autoClose: 3000,
    })
  } catch (error) {
    toast('Gagal Mendownload Report', {
      theme: 'light',
      type: 'error',
      dangerouslyHTMLString: true,
      autoClose: 3000,
    })
  } finally {
    isDownloading.value = false
  }
}

onMounted(() => {
  store.fetchReports()
})
</script>
