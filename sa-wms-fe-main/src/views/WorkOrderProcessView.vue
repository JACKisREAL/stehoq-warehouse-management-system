<template>
  <div class="flex flex-col gap-2 bg-white rounded-xl shadow-sm">
    <!-- Header: Title + Scan -->
    <div class="px-5 py-4 flex items-center justify-between">
      <div>
        <h2 class="text-lg font-bold text-gray-900 m-0">{{ wo.workOrderNumber }}</h2>
        <p class="text-md text-gray-900 m-0">{{ wo.assetName }}</p>
      </div>
      <div class="flex items-center gap-2">
        <p class="text-md text-gray-900 m-0">Total Order: {{ wo.qty }}</p>
        <p class="text-md text-gray-900 m-0">Total Scanned: {{ totalScanned }}</p>

        <!-- Scan Button -->
        <button
          class="flex items-center gap-1.5 px-4 py-2 text-white text-sm font-semibold rounded-lg transition border-none"
          :class="[
            woProcess.isFetching || processes.length === 0 || totalScanned >= wo.qty
              ? 'opacity-50 cursor-not-allowed bg-gray-400'
              : 'cursor-pointer bg-primary hover:bg-primary-dark',
          ]"
          @click="openScanModal"
          :disabled="woProcess.isFetching || processes.length === 0 || totalScanned >= wo.qty"
        >
          <icon-scan class="w-4 h-4" />
          Scan Label
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full border-t border-gray-100">
      <!-- Placeholder -->
      <base-list-placeholder :is-fetching="woProcess.isFetching" />

      <!-- Base Table -->
      <base-table v-if="!woProcess.isFetching" :columns="columns" :data="processes">
        <template #default="{ row }" v-if="wo.category == 'Outbound'">
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.labelCode }}
          </td>
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.scannedAt ? formatDate(row.scannedAt) : '-' }}
          </td>
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.outboundScannedAt ? formatDate(row.outboundScannedAt) : '-' }}
          </td>
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.outboundScanner?.userName ?? '-' }}
          </td>
        </template>

        <template #default="{ row }" v-else>
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.labelCode }}
          </td>

          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.scannedAt ? formatDate(row.scannedAt) : '-' }}
          </td>
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.scanner?.userName ?? '-' }}
          </td>
        </template>
      </base-table>

      <!-- Scan Modal -->
      <base-modal v-model="isShowScanModal" :errorMsg="errorScanMsg" title="Scan Label">
        <div class="flex relative min-h-60 items-center justify-center">
          <span
            v-if="!isCameraReady"
            class="w-60 h-60 absolute border-10 border-primary-dark border-t-primary rounded-full animate-spin"
          ></span>
          <qrcode-stream
            class="w-60 h-60 absolute -scale-x-100"
            v-show="isCameraReady"
            @detect="onDetect"
            @camera-on="onCameraOn"
            @error="onScanError"
          />
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="closeScanner"
          >
            Close
          </button>
        </template>
      </base-modal>
    </div>
  </div>
</template>

<script setup>
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseModal from '@/components/BaseModal.vue'
import BaseTable from '@/components/BaseTable.vue'
import IconScan from '@/components/icons/IconScan.vue'
import { formatDate } from '@/plugins/helper'
import { useWoProcess } from '@/stores/woProcess'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref } from 'vue'
import { QrcodeStream } from 'vue-qrcode-reader'
import { useRoute } from 'vue-router'
import { toast } from 'vue3-toastify'

const route = useRoute()
const woProcess = useWoProcess()
const { totalScanned, wo, processes } = storeToRefs(woProcess)

const id = computed(() => route.query.id)
const category = computed(() => route.query.category || 'Inbound')

const isShowScanModal = ref(false)
const isCameraReady = ref(false)
const errorScanMsg = ref('')

const columns = ref([
  { key: 'labelCode', label: 'Label Code', align: 'center' },
  { key: 'scannedAt', label: 'Scanned At', align: 'center' },
  { key: 'scannedBy', label: 'Scanned By', align: 'center' },
])

const getWoProcess = async () => {
  try {
    await woProcess.getWoProcess(id.value, category.value)

    if (category.value == 'Outbound') {
      columns.value.splice(1, 0, { key: 'inboundScan', label: 'Inbound Scan', align: 'center' })
    }
  } catch (error) {
    console.error('Fetch WO Process Error:', error)
  }
}

const openScanModal = () => {
  isShowScanModal.value = true
  isCameraReady.value = false
}

const closeScanner = () => {
  isShowScanModal.value = false
  isCameraReady.value = false
}

const onDetect = async (value) => {
  const scannedCode = value[0].rawValue
  console.log('scanned: ' + scannedCode)

  try {
    await woProcess.scanLabel(scannedCode)

    closeScanner()
    toast('Berhasil Scan Label', {
      theme: 'light',
      type: 'success',
      dangerouslyHTMLString: true,
      autoClose: 1000,
    })
  } catch (error) {
    console.error('Camera Error:', error)
    errorScanMsg.value = `Scan Gagal: ${error}`
  }
}

const onCameraOn = () => {
  console.log('kamera idup')
  isCameraReady.value = true
}

const onScanError = (error) => {
  console.error('Camera Error:', error.name)
  errorScanMsg.value = error.name
}

onMounted(() => {
  getWoProcess()
})
</script>
