<template>
  <div class="flex flex-col gap-4">
    <!-- Filter -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white rounded-xl p-4">
      <div class="flex flex-col gap-1.5">
        <label class="text-xs font-semibold text-gray-500 ml-1">Warehouse</label>
        <div class="relative">
          <select
            v-model="selectedWarehouse"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none appearance-none cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/10 transition shadow-sm"
          >
            <option value="">All Warehouses</option>
            <option v-for="w in whStore.warehouseOptions" :key="w.value" :value="w.value">
              {{ w.label }}
            </option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-xs font-semibold text-gray-500 ml-1">Category</label>
        <div class="relative">
          <select
            v-model="selectedCategory"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none appearance-none cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/10 transition shadow-sm"
          >
            <option value="">All Categories</option>
            <option
              v-for="category in ASSET_CATEGORIES"
              :key="category.value"
              :value="category.value"
            >
              {{ category.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Header Search -->
    <div
      class="flex flex-col gap-2 bg-white rounded-xl"
      style="box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06)"
    >
      <div class="px-5 py-4 flex items-center justify-between">
        <h2 class="text-lg font-bold text-gray-900 m-0">Storage Bin List</h2>
        <div class="flex items-center gap-3">
          <div class="relative flex items-center">
            <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
            <input
              v-model="search"
              type="text"
              placeholder="Search address..."
              class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none w-60 transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </div>
          <button
            @click="openAddModal"
            class="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition cursor-pointer border-none"
          >
            <icon-add class="w-4 h-4" />
            Add Storage Bin
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="w-full border-t border-gray-100">
        <base-list-placeholder :is-fetching="isFetching" />

        <base-table v-if="!isFetching" :columns="columns" :data="bins">
          <template #default="{ row }">
            <td class="px-5 py-4">
              <p class="text-sm font-bold text-gray-900 m-0">{{ row.warehouse?.warehouseName }}</p>
              <p class="text-xs text-gray-400 m-0">{{ row.warehouse?.warehousesLocation }}</p>
            </td>
            <td class="px-5 py-4 text-center">
              <span
                class="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200 uppercase"
              >
                {{ row.storageBinAddress }}
              </span>
            </td>
            <td class="px-5 py-4 text-center">
              <asset-category-chip :category="row.category" />
            </td>
            <td class="px-5 py-4 text-center text-sm font-semibold text-gray-700">
              {{ row.asset?.assetName || '-' }}
            </td>
            <td class="px-5 py-4 text-center text-sm text-gray-500">{{ row.remarks }}</td>
            <td class="px-5 py-4">
              <div class="flex items-center justify-center gap-3">
                <button
                  @click="openViewModal(row)"
                  class="text-blue-500 hover:text-blue-700 bg-transparent border-none p-0 cursor-pointer"
                >
                  <icon-eye class="w-5 h-5" />
                </button>
                <button
                  @click="openEditModal(row)"
                  class="text-green-500 hover:text-green-700 bg-transparent border-none p-0 cursor-pointer"
                >
                  <icon-edit class="w-5 h-5" />
                </button>
                <button
                  @click="openDeleteModal(row)"
                  class="text-red-500 hover:text-red-700 bg-transparent border-none p-0 cursor-pointer"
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
          :per-page="10"
          label="bins"
          @change="currentPage = $event"
        />
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <base-modal
      v-model="isShowAddEditModal"
      :title="isEditMode ? 'Edit Storage Bin' : 'Add Storage Bin'"
      :errorMsg="errorMsg"
    >
      <div class="grid grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5 col-span-2">
          <base-select-input
            label="Warehouse"
            v-model="form.warehouseID"
            :options="whStore.warehouseOptions"
          />
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <base-select-input v-model="form.category" label="Category" :options="ASSET_CATEGORIES" />
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <base-select-input
            label="Asset Allocation"
            v-model="form.assetAllocation"
            :options="assetStore.assetOptions"
          />
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Remarks</label>
          <textarea
            v-model="form.remarks"
            rows="3"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none focus:border-primary"
          ></textarea>
        </div>
      </div>
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] cursor-pointer"
          @click="isShowAddEditModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold cursor-pointer"
          @click="handleSave"
        >
          {{ isEditMode ? 'Save Changes' : 'Submit' }}
        </button>
      </template>
    </base-modal>

    <!-- View Modal -->
    <base-modal v-model="isShowViewModal" title="Storage Bin Detail">
      <div v-if="selectedItem" class="grid grid-cols-2 gap-4 text-sm">
        <div class="flex flex-col gap-1">
          <span class="text-gray-500 font-medium">Warehouse</span>
          <span class="text-gray-900 font-semibold">{{
            selectedItem.warehouse?.warehouseName
          }}</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-gray-500 font-medium">Bin Address</span>
          <span class="text-gray-900 font-semibold">{{ selectedItem.storageBinAddress }}</span>
        </div>
        <div class="flex flex-col gap-1 w-fit">
          <span class="text-gray-500 font-medium">Category</span>
          <asset-category-chip :category="selectedItem.category" />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-gray-500 font-medium">Asset Allocation</span>
          <span class="font-semibold">{{ selectedItem.asset?.assetName || '-' }}</span>
        </div>
        <div class="flex flex-col gap-1 col-span-2 border-t border-gray-100 pt-3 mt-1">
          <span class="text-gray-500 font-medium">Remarks</span>
          <p class="text-gray-700 italic m-0">
            {{ selectedItem.remarks || 'No remarks available' }}
          </p>
        </div>
      </div>
      <template #footer>
        <button
          class="px-5 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition cursor-pointer"
          @click="isShowViewModal = false"
        >
          Close
        </button>
      </template>
    </base-modal>

    <!-- Delete Modal -->
    <base-modal v-model="isShowDeleteModal" title="Confirm Delete">
      <div class="flex flex-col gap-2">
        <p class="text-sm text-gray-700 m-0">Are you sure you want to delete this storage bin?</p>
        <p class="text-[13px] font-bold text-red-600 bg-red-50 p-2 rounded border border-red-100">
          Address: {{ selectedItem?.storageBinAddress }}
        </p>
      </div>
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] cursor-pointer"
          @click="isShowDeleteModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold cursor-pointer"
          @click="handleDelete"
        >
          Delete
        </button>
      </template>
    </base-modal>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useStorageBin } from '@/stores/storagebin'
import { useWarehouse } from '@/stores/warehouse'

// Icons
import IconEye from '@/components/icons/IconEye.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconTrash from '@/components/icons/IconTrash.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconSearch from '@/components/icons/IconSearch.vue'

// Base Components
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseTable from '@/components/BaseTable.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseModal from '@/components/BaseModal.vue'
import { ASSET_CATEGORIES, useAsset } from '@/stores/asset'
import AssetCategoryChip from '@/components/AssetCategoryChip.vue'
import BaseSelectInput from '@/components/BaseSelectInput.vue'

const binStore = useStorageBin()
const whStore = useWarehouse()
const assetStore = useAsset()

const { bins, search, currentPage, isFetching, total, selectedCategory, selectedWarehouse } =
  storeToRefs(binStore)

// State Modals & UI
const isShowAddEditModal = ref(false)
const isShowViewModal = ref(false)
const isShowDeleteModal = ref(false)
const isEditMode = ref(false)
const errorMsg = ref('')
const selectedItem = ref(null)

const form = ref({
  warehouseID: '',
  assetAllocation: '',
  category: '',
  remarks: '',
})

const columns = [
  { key: 'warehouse', label: 'Warehouse', align: 'left' },
  { key: 'address', label: 'Storage Bin Address', align: 'center' },
  { key: 'category', label: 'Category', align: 'center' },
  { key: 'allocation', label: 'Asset Allocation', align: 'center' },
  { key: 'remarks', label: 'Remarks', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'center' },
]

// Logic Search & Pagination
let timeoutId = null
watch([search, selectedWarehouse, selectedCategory], () => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    currentPage.value = 1
    binStore.fetchBins()
  }, 500)
})

watch(currentPage, () => binStore.fetchBins())

onMounted(() => {
  whStore.fetchOptions()
  assetStore.fetchOptions()
  binStore.fetchBins()
})

// Action Handlers
const openAddModal = () => {
  isEditMode.value = false
  form.value = { warehouseID: '', assetAllocation: '', category: '', remarks: '' }
  errorMsg.value = ''
  isShowAddEditModal.value = true
}

const openEditModal = (item) => {
  isEditMode.value = true
  selectedItem.value = item
  form.value = {
    id: item.id,
    warehouseID: item.warehouse?.id,
    assetAllocation: item.asset?.id,
    category: item.category,
    remarks: item.remarks,
  }
  errorMsg.value = ''
  isShowAddEditModal.value = true
}

const openViewModal = (item) => {
  selectedItem.value = item
  isShowViewModal.value = true
}

const openDeleteModal = (item) => {
  selectedItem.value = item
  isShowDeleteModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''

  if (!form.value.warehouseID || !form.value.assetAllocation) {
    errorMsg.value = 'Warehouse and Bin Address are required'
    return
  }

  try {
    if (isEditMode.value) {
      await binStore.updateBin(form.value)
    } else {
      await binStore.addBin(form.value)
    }
    isShowAddEditModal.value = false
    binStore.fetchBins()
  } catch (e) {
    errorMsg.value = e || 'Something went wrong'
  }
}

const handleDelete = async () => {
  try {
    await binStore.deleteBin(selectedItem.value.id)
    isShowDeleteModal.value = false
    binStore.fetchBins()
  } catch (e) {
    alert(e || 'Failed to delete item')
  }
}
</script>
