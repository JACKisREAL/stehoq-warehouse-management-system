<template>
  <div class="flex flex-col bg-white rounded-xl">
    <div class="px-5 py-4 flex items-center justify-between shadow-sm">
      <h2 class="text-lg font-bold text-gray-900 m-0">{{ title }}</h2>
      <div class="flex items-center gap-3">
        <div class="relative flex items-center">
          <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            v-model="search"
            type="text"
            placeholder="Search work orders..."
            class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none w-64 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>
        <select
          v-model="selectedStatus"
          class="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none bg-white cursor-pointer"
        >
          <option value="">All Status</option>
          <option v-for="s in statusOptions" :key="s.value" :value="s.value">
            {{ s.label }}
          </option>
        </select>
        <button
          @click="openAddModal"
          class="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition border-none cursor-pointer"
        >
          <icon-add class="w-4 h-4" />
          Add Work Order
        </button>
      </div>
    </div>

    <div class="w-full border-t border-gray-100">
      <base-list-placeholder :is-fetching="isFetching" />

      <base-table v-if="!isFetching" :columns="columns" :data="workOrders">
        <template #default="{ row }">
          <td class="px-5 py-4 text-center text-sm text-gray-600 font-medium">
            {{ row.workOrderNumber }}
          </td>
          <td class="px-5 py-4">
            <p class="text-sm font-bold text-gray-900 m-0">
              {{ row.warehouse?.warehouseName || '-' }}
            </p>
          </td>
          <td class="px-5 py-4 text-center text-sm text-gray-600 font-medium">
            {{ row.storageBin?.storageBinAddress || '-' }}
          </td>
          <td class="px-5 py-4 text-sm text-gray-600">{{ row.asset?.assetName || '-' }}</td>
          <td class="px-5 py-4 text-center text-sm text-gray-600">{{ row.qty }}</td>
          <td class="px-5 py-4 text-sm text-gray-500 max-w-xs truncate">{{ row.remarks }}</td>
          <td class="px-5 py-4 text-center">
            <span
              :class="{
                'bg-yellow-100 text-yellow-600': row.status === 'To-Do',
                'bg-blue-100 text-blue-600': row.status === 'On Progress',
                'bg-green-100 text-green-600': row.status === 'Done',
              }"
              class="px-2.5 py-1 rounded-full text-[10px] font-bold w-fit mx-auto flex items-center justify-center gap-1"
            >
              <icon-clock v-if="row.status === 'To-Do'" class="w-3 h-3" />
              <icon-spinner v-else-if="row.status === 'On Progress'" class="w-3 h-3" />
              <icon-check v-else class="w-3 h-3" />
              {{ row.status }}
            </span>
          </td>
          <td class="px-5 py-2">
            <div class="flex items-center justify-center gap-3">
              <button
                v-if="props.type === 'Inbound'"
                @click="printLabel(row)"
                class="text-gray-500 hover:text-gray-800 transition-colors cursor-pointer bg-transparent border-none p-0"
                title="Print Label"
              >
                <icon-print class="w-5 h-5" />
              </button>
              <button
                @click="toWoProcess(row)"
                class="text-blue-500 hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <icon-eye class="w-5 h-5" />
              </button>
              <button
                @click="openEditModal(row)"
                class="text-green-500 hover:text-green-700 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <icon-edit class="w-5 h-5" />
              </button>
              <button
                @click="openDeleteModal(row)"
                class="text-red-500 hover:text-red-700 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <icon-trash class="w-5 h-5" />
              </button>
            </div>
          </td>
        </template>
      </base-table>

      <base-pagination
        v-if="!isFetching"
        :current="currentPage"
        :total="total"
        :per-page="perPage"
        label="work orders"
        @change="onPageChange"
      />

      <!-- Add/Edit Modal -->
      <base-modal
        v-model="isShowAddEditModal"
        :title="isEditMode ? `Edit ${props.type} Work Order` : `Add ${props.type} Work Order`"
        :errorMsg="errorMsg"
      >
        <div class="grid grid-cols-2 gap-4">
          <!-- 1. Warehouse -->
          <base-select-input
            label="Warehouse Name"
            v-model="form.warehouseID"
            :options="warehouseOptions"
            :loading="isFetchingWarehouses"
            placeholder="Select warehouse"
            required
          />

          <!-- 2. Storage Bin (enabled only after warehouse is chosen) -->
          <base-select-input
            label="Storage Bin"
            v-model="form.storageBinID"
            :options="filteredStorageBins"
            :disabled="!form.warehouseID"
            placeholder="Select storage bin"
            required
          />

          <!-- 3. Asset Name (always disabled — auto-filled from storage bin) -->
          <base-input
            label="Asset Name"
            :model-value="form.assetName"
            placeholder="Auto-filled from storage bin"
            disabled
          />

          <!-- 4. Qty -->
          <base-input label="Qty" v-model="form.qty" placeholder="e.g. 10" type="number" />

          <!-- 6. Remarks -->
          <base-input
            label="Remarks"
            v-model="form.remarks"
            placeholder="e.g. Additional notes"
            :class="isEditMode ? '' : 'col-span-2'"
          />
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowAddEditModal = false"
          >
            Cancel
          </button>
          <button
            :disabled="isSaving"
            class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            @click="handleSave"
          >
            <span v-if="isSaving">Saving...</span>
            <span v-else>{{ !isEditMode ? 'Submit' : 'Save Changes' }}</span>
          </button>
        </template>
      </base-modal>

      <!-- Delete Modal -->
      <base-modal v-model="isShowDeleteModal" title="Confirm Delete">
        <p class="text-sm text-gray-700">
          Are you sure you want to delete work order
          <span class="font-semibold">{{ selectedItem?.workOrderNumber }}</span
          >?
        </p>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowDeleteModal = false"
          >
            Cancel
          </button>
          <button
            :disabled="isDeleting"
            class="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
            @click="handleDelete"
          >
            <span v-if="isDeleting">Deleting...</span>
            <span v-else>Delete</span>
          </button>
        </template>
      </base-modal>

      <!-- View Modal -->
      <base-modal v-model="isShowViewModal" title="Work Order Detail" width="480px">
        <div class="grid grid-cols-3 gap-x-4 gap-y-4">
          <p class="text-sm text-gray-400 m-0">WO Number</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.workOrderNumber }}
          </p>

          <p class="text-sm text-gray-400 m-0">WO Category</p>
          <span
            :class="{
              'bg-blue-100 text-blue-600': selectedItem?.woCategory === 'Inbound',
              'bg-purple-100 text-purple-600': selectedItem?.woCategory === 'Outbound',
            }"
            class="px-2.5 py-1 rounded-full text-[10px] font-bold w-fit flex items-center gap-1 col-span-2"
          >
            <icon-inbound v-if="selectedItem?.woCategory === 'Inbound'" class="w-3 h-3" />
            <icon-outbound v-else class="w-3 h-3" />
            {{ selectedItem?.woCategory }}
          </span>

          <p class="text-sm text-gray-400 m-0">Warehouse Name</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.warehouse?.warehouseName }}
          </p>

          <p class="text-sm text-gray-400 m-0">Storage Bin Address</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.storageBin?.storageBinAddress }}
          </p>

          <p class="text-sm text-gray-400 m-0">Asset Name</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.asset?.assetName }}
          </p>

          <p class="text-sm text-gray-400 m-0">Qty</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.qty }}
          </p>

          <p class="text-sm text-gray-400 m-0">Remarks</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem?.remarks }}
          </p>

          <p class="text-sm text-gray-400 m-0">Status</p>
          <span
            :class="{
              'bg-yellow-100 text-yellow-600': selectedItem?.status === 'To-Do',
              'bg-blue-100 text-blue-600': selectedItem?.status === 'On Progress',
              'bg-green-100 text-green-600': selectedItem?.status === 'Done',
            }"
            class="px-2.5 py-1 rounded-full text-[10px] font-bold w-fit flex items-center gap-1 col-span-2"
          >
            <icon-clock v-if="selectedItem?.status === 'To-Do'" class="w-3 h-3" />
            <icon-spinner v-else-if="selectedItem?.status === 'On Progress'" class="w-3 h-3" />
            <icon-check v-else class="w-3 h-3" />
            {{ selectedItem?.status }}
          </span>
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowViewModal = false"
          >
            Close
          </button>
        </template>
      </base-modal>

      <!-- Print Loading Modal -->
      <base-modal v-model="isPrinting" width="480px" :closeable="false">
        <div class="flex relative min-h-60 items-center justify-center">
          <span
            class="w-60 h-60 absolute border-10 border-primary-dark border-t-primary rounded-full animate-spin"
          ></span>
          <p class="text-md text-gray-900 m-0">Printing Work Order Label...</p>
        </div>
      </base-modal>
    </div>
  </div>
</template>

<script setup>
import { useStorageBin } from '@/stores/storagebin'
import { useWarehouse } from '@/stores/warehouse'
import { useWorkOrder } from '@/stores/workOrder'
import { storeToRefs } from 'pinia'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import BaseInput from '@/components/BaseInput.vue'
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseModal from '@/components/BaseModal.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseSelectInput from '@/components/BaseSelectInput.vue'
import BaseTable from '@/components/BaseTable.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconClock from '@/components/icons/IconClock.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconEye from '@/components/icons/IconEye.vue'
import IconInbound from '@/components/icons/IconInbound.vue'
import IconOutbound from '@/components/icons/IconOutbound.vue'
import IconPrint from '@/components/icons/IconPrint.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconSpinner from '@/components/icons/IconSpinner.vue'
import IconTrash from '@/components/icons/IconTrash.vue'

const router = useRouter()
const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: (v) => ['Inbound', 'Outbound'].includes(v),
  },
})

const title = computed(() => `${props.type} Work Order List`)

/* ================= STORE ================= */
const workOrderStore = useWorkOrder()
const warehouseStore = useWarehouse()
const storageBinStore = useStorageBin()

const { workOrders, search, currentPage, total, selectedStatus, isFetching, perPage } =
  storeToRefs(workOrderStore)

const { warehouseOptions, isFetching: isFetchingWarehouses } = storeToRefs(warehouseStore)
const { bins } = storeToRefs(storageBinStore)

/* ================= COMPUTED ================= */

// Storage bins filtered by selected warehouse
const filteredStorageBins = computed(() => {
  if (!form.value.warehouseID) return []
  return bins.value
    .filter((b) => b.warehouseID === form.value.warehouseID)
    .map((b) => ({
      label: b.storageBinAddress,
      value: b.id,
      assetID: b.asset?.id ?? b.assetID ?? null,
      assetName: b.asset?.assetName ?? '',
    }))
})

/* ================= STATE ================= */
const isShowAddEditModal = ref(false)
const isEditMode = ref(false)
const isShowViewModal = ref(false)
const isPrinting = ref(false)
const isShowDeleteModal = ref(false)
const isSaving = ref(false)
const isDeleting = ref(false)

const selectedItem = ref(null)
const errorMsg = ref('')

const defaultForm = () => ({
  category: props.type,
  warehouseID: '',
  storageBinID: '',
  storageBinAddress: '',
  assetID: '',
  assetName: '',
  qty: '',
  remarks: '',
})

const form = ref(defaultForm())

const statusOptions = [
  { label: 'To-Do', value: 'To-Do' },
  { label: 'On Progress', value: 'On Progress' },
  { label: 'Done', value: 'Done' },
]

const columns = [
  { key: 'workOrderNumber', label: 'WO Number', align: 'center' },
  { key: 'warehouseName', label: 'Warehouse Name', align: 'center' },
  { key: 'storageBinAddress', label: 'Storage Bin Address', align: 'center' },
  { key: 'assetName', label: 'Asset Name', align: 'center' },
  { key: 'qty', label: 'Qty', align: 'center' },
  { key: 'remarks', label: 'Remarks', align: 'center' },
  { key: 'status', label: 'Status', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'center' },
]

/* ================= WATCH ================= */

// When warehouse changes → reset all downstream fields
watch(
  () => form.value.warehouseID,
  () => {
    form.value.storageBinID = ''
    form.value.storageBinAddress = ''
    form.value.assetID = ''
    form.value.assetName = ''
  },
)

watch(
  () => form.value.storageBinID,
  (binId) => {
    const bin = bins.value.find((b) => b.id === binId)

    form.value.assetID = bin?.asset?.id ?? bin?.assetAllocation ?? bin?.assetID ?? ''

    form.value.assetName = bin?.asset?.assetName ?? ''
    form.value.storageBinAddress = bin?.storageBinAddress ?? ''
  },
)

// Single debounced watcher for search + status filter
let timeoutId
watch([search, selectedStatus], () => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    currentPage.value = 1
    workOrderStore.fetchWorkOrders()
  }, 400)
})

watch(currentPage, () => {
  workOrderStore.fetchWorkOrders()
})

// Handle type change
watch(
  () => props.type,
  (val) => {
    workOrderStore.selectedType = val
    currentPage.value = 1
    workOrderStore.fetchWorkOrders()
  },
  { immediate: true },
)

/* ================= LIFECYCLE ================= */

onMounted(() => {
  workOrderStore.selectedType = props.type
  workOrderStore.selectedStatus = ''
  workOrderStore.search = ''
  workOrderStore.currentPage = 1
  workOrderStore.fetchWorkOrders()
  warehouseStore.fetchOptions()
  storageBinStore.fetchBins()
})

onUnmounted(() => {
  workOrderStore.search = ''
  workOrderStore.selectedStatus = ''
  workOrderStore.currentPage = 1
  clearTimeout(timeoutId)
})

/* ================= METHODS ================= */

const onPageChange = (page) => {
  currentPage.value = page
  workOrderStore.fetchWorkOrders()
}

const openAddModal = () => {
  errorMsg.value = ''
  isEditMode.value = false
  form.value = defaultForm()
  isShowAddEditModal.value = true
}

const openEditModal = (item) => {
  errorMsg.value = ''
  isEditMode.value = true
  form.value = {
    ...defaultForm(),
    id: item.id,
    category: item.category,
    warehouseID: item.warehouse?.id || item.warehouseID,
    storageBinID: item.storageBin?.id || item.storageBinID,
    storageBinAddress: item.storageBin?.storageBinAddress || '',
    assetID: item.asset?.id || item.assetID,
    assetName: item.asset?.assetName || '',
    qty: item.qty,
    remarks: item.remarks,
  }
  isShowAddEditModal.value = true
}

const toWoProcess = (item) => {
  // selectedItem.value = item
  // isShowViewModal.value = true

  // navigate to process view with query param ?id=xxx&category=xxx
  const category = item.category || props.type
  const id = item.id
  router.push({
    path: 'work-order-process',
    query: { id, category },
  })
}

const openDeleteModal = (item) => {
  selectedItem.value = item
  isShowDeleteModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''

  if (!form.value.warehouseID) {
    errorMsg.value = 'Warehouse is required'
    return
  }
  if (!form.value.storageBinID) {
    errorMsg.value = 'Storage Bin is required'
    return
  }
  if (!form.value.assetID) {
    errorMsg.value = 'No asset linked to this storage bin'
    return
  }

  const payload = {
    category: form.value.category,
    warehouseID: form.value.warehouseID,
    storageBinID: form.value.storageBinID,
    assetID: form.value.assetID,
    qty: Number(form.value.qty),
    remarks: form.value.remarks ?? '',
  }

  // only include id for edit
  if (isEditMode.value) {
    payload.id = form.value.id
  }

  isSaving.value = true
  try {
    if (isEditMode.value) {
      await workOrderStore.updateWorkOrder(payload)
    } else {
      await workOrderStore.addWorkOrder(payload)
    }
    isShowAddEditModal.value = false
  } catch (err) {
    errorMsg.value = err?.response?.data?.message || err.message || 'Something went wrong'
  } finally {
    isSaving.value = false
  }
}

const handleDelete = async () => {
  isDeleting.value = true
  try {
    await workOrderStore.deleteWorkOrder(selectedItem.value.id)
    isShowDeleteModal.value = false
    selectedItem.value = null
  } catch (err) {
    alert('Failed to delete: ' + (err?.response?.data?.message || err.message))
  } finally {
    isDeleting.value = false
  }
}

const printLabel = async (row) => {
  isPrinting.value = true

  try {
    await workOrderStore.printLabel(row.id)
    await workOrderStore.fetchWorkOrders()
  } catch (err) {
    alert('Failed to print label: ' + err.message)
  } finally {
    isPrinting.value = false
  }
}
</script>
