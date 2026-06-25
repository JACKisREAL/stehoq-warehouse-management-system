<template>
  <div
    class="flex flex-col gap-2 bg-white rounded-xl"
    style="box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06)"
  >
    <!-- Header Search Filter -->
    <div class="px-5 py-4 flex items-center justify-between">
      <h2 class="text-lg font-bold text-gray-900 m-0">Asset List</h2>
      <div class="flex items-center gap-3">
        <div class="relative flex items-center">
          <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            v-model="ast.search"
            type="text"
            placeholder="Search assets..."
            class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none w-60 transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400"
          />
        </div>
        <button
          class="flex items-center gap-1.5 px-4 py-2 border border-gray-200 bg-white rounded-lg text-sm font-medium text-gray-700 cursor-pointer transition hover:bg-gray-50"
          @click="isShowFilterModal = true"
        >
          <icon-filter class="w-4 h-4" />
          Filter
        </button>
        <button
          class="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition cursor-pointer border-none"
          @click="openAddModal"
        >
          <icon-add class="w-4 h-4" />
          Add Asset
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full border-t border-gray-100">
      <base-list-placeholder :is-fetching="ast.isFetching" />

      <base-table v-if="!ast.isFetching" :columns="columns" :data="ast.assets">
        <template #default="{ row }">
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.assetNumber }}
          </td>
          <td class="px-5 py-2">
            <p class="text-sm font-semibold text-gray-900 m-0">{{ row.assetName }}</p>
          </td>
          <td class="px-5 py-2 text-center capitalize">
            <asset-category-chip :category="row.category" />
          </td>
          <td class="px-5 py-2 text-center text-sm font-semibold text-gray-900">
            {{ formatCurrency(row.price) }}
          </td>
          <td class="px-5 py-2 text-sm text-gray-600">{{ row.supplier?.supplierName || '-' }}</td>
          <td class="px-5 py-2 text-sm text-gray-500">{{ row.remarks || '-' }}</td>
          <td class="px-5 py-2">
            <div class="flex items-center justify-center gap-3">
              <button
                @click="openViewModal(row)"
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
        v-if="!ast.isFetching"
        :current="currentPage"
        :total="ast.total"
        :per-page="ast.perPage"
        label="assets"
        @change="currentPage = $event"
      />
    </div>

    <!-- Add/Edit Modal -->
    <base-modal
      v-model="isShowAddEditModal"
      :title="isEditMode ? 'Edit Asset' : 'Add Asset'"
      :errorMsg="errorMsg"
    >
      <div class="grid grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Asset Name</label>
          <input
            v-model="form.assetName"
            type="text"
            placeholder="e.g. Forklift Toyota"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
          />
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Category</label>
          <select
            v-model="form.category"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
          >
            <option value="" disabled>Select category</option>
            <option
              v-for="category in ASSET_CATEGORIES"
              :value="category.value"
              :key="category.value"
            >
              {{ category.label }}
            </option>
          </select>
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Price</label>
          <input
            v-model.number="form.price"
            type="number"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
          />
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Supplier</label>
          <select
            v-model="form.supplierID"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
          >
            <option value="">Select supplier</option>
            <option v-for="s in sup.suppliers" :key="s.id" :value="s.id">
              {{ s.supplierName }}
            </option>
          </select>
        </div>
        <div class="flex flex-col gap-1.5 col-span-2">
          <label class="text-[13px] font-medium text-gray-700">Remarks</label>
          <input
            v-model="form.remarks"
            type="text"
            class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
          />
        </div>
      </div>
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px]"
          @click="isShowAddEditModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold"
          @click="handleSave"
        >
          {{ isEditMode ? 'Save Changes' : 'Submit' }}
        </button>
      </template>
    </base-modal>

    <!-- Delete Modal -->
    <base-modal v-model="isShowDeleteModal" title="Confirm Delete">
      <p class="text-sm text-gray-700">
        Are you sure you want to delete
        <span class="font-semibold">{{ selectedItem?.assetName }}</span
        >?
      </p>
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px]"
          @click="isShowDeleteModal = false"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold"
          @click="handleDelete"
        >
          Delete
        </button>
      </template>
    </base-modal>

    <!-- View Modal -->
    <base-modal v-model="isShowViewModal" title="Asset Detail" width="480px">
      <div class="grid grid-cols-3 gap-4" v-if="selectedItem">
        <p class="text-sm text-gray-400 m-0">Asset Number</p>
        <p class="text-sm font-semibold col-span-2 m-0">{{ selectedItem.assetNumber }}</p>
        <p class="text-sm text-gray-400 m-0">Asset Name</p>
        <p class="text-sm font-semibold col-span-2 m-0">{{ selectedItem.assetName }}</p>
        <p class="text-sm text-gray-400 m-0">Category</p>
        <p class="col-span-2">
          <asset-category-chip :category="selectedItem.category" />
        </p>

        <!-- Row 4 -->
        <p class="text-sm text-gray-400 m-0">Price</p>
        <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
          {{ formatCurrency(selectedItem.price) }}
        </p>

        <!-- Row 5 -->
        <p class="text-sm text-gray-400 m-0">Supplier</p>
        <p class="text-sm font-semibold col-span-2 m-0">
          {{ selectedItem.supplier?.supplierName || '-' }}
        </p>

        <p class="text-sm text-gray-400 m-0">Remarks</p>
        <p class="text-sm font-semibold col-span-2 m-0">
          {{ selectedItem.remarks || '–' }}
        </p>
      </div>
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px]"
          @click="isShowViewModal = false"
        >
          Close
        </button>
      </template>
    </base-modal>

    <!-- Filter Modal -->
    <base-modal v-model="isShowFilterModal" title="Filter Assets" width="400px">
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-medium text-gray-700">Category</label>
        <select
          v-model="ast.filterCategory"
          class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] outline-none"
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
      <template #footer>
        <button
          class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px]"
          @click="resetFilter"
        >
          Reset
        </button>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold"
          @click="applyFilter"
        >
          Apply Filter
        </button>
      </template>
    </base-modal>
  </div>
</template>

<script setup>
import { watch, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ASSET_CATEGORIES, useAsset } from '@/stores/asset'
import { useSupplier } from '@/stores/supplier'

// Icons
import IconEye from '@/components/icons/IconEye.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconTrash from '@/components/icons/IconTrash.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconFilter from '@/components/icons/IconFilter.vue'

// Components
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseTable from '@/components/BaseTable.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseModal from '@/components/BaseModal.vue'
import { formatCurrency } from '@/plugins/helper'
import AssetCategoryChip from '@/components/AssetCategoryChip.vue'

const ast = useAsset()
const sup = useSupplier()
const { search, currentPage } = storeToRefs(ast)

const isShowAddEditModal = ref(false)
const isEditMode = ref(false)
const isShowViewModal = ref(false)
const isShowDeleteModal = ref(false)
const isShowFilterModal = ref(false)

const form = ref({
  assetName: '',
  category: '',
  price: 0,
  supplierID: '',
  remarks: '',
})

const selectedItem = ref(null)
const errorMsg = ref('')
let timeoutId = null

const columns = [
  { key: 'assetNumber', label: 'Asset Number', align: 'center' },
  { key: 'assetName', label: 'Asset Name', align: 'left' },
  { key: 'category', label: 'Category', align: 'center' },
  { key: 'price', label: 'Price', align: 'center' },
  { key: 'supplierName', label: 'Supplier', align: 'left' },
  { key: 'remarks', label: 'Remarks', align: 'left' },
  { key: 'actions', label: 'Actions', align: 'center' },
]

// Search Watcher
watch(search, () => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    currentPage.value = 1
    ast.fetchAssets()
  }, 500)
})

// Pagination Watcher
watch(currentPage, () => ast.fetchAssets())

onMounted(() => {
  ast.fetchAssets()
  sup.fetchSuppliers()
})

const openAddModal = () => {
  isEditMode.value = false
  errorMsg.value = ''
  form.value = { assetName: '', category: '', price: 0, supplierID: null, remarks: null }
  isShowAddEditModal.value = true
}

const openEditModal = (item) => {
  isEditMode.value = true
  errorMsg.value = ''
  form.value = {
    id: item.id,
    assetName: item.assetName,
    category: item.category,
    price: item.price,
    supplierID: item.supplier?.id ?? '',
    remarks: item.remarks ?? '',
  }
  isShowAddEditModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''
  if (!form.value.assetName || !form.value.category || !form.value.price) {
    errorMsg.value = 'Please fill all required fields'
    return
  }

  try {
    if (isEditMode.value) {
      await ast.updateAsset(form.value)
    } else {
      await ast.addAsset(form.value)
    }
    isShowAddEditModal.value = false
    ast.fetchAssets() // Refresh data setelah simpan
  } catch (error) {
    errorMsg.value = error || 'An error occurred'
  }
}

const openViewModal = (item) => {
  selectedItem.value = item
  isShowViewModal.value = true
}

const openDeleteModal = (item) => {
  selectedItem.value = item
  isShowDeleteModal.value = true
}

const handleDelete = async () => {
  try {
    await ast.deleteAsset(selectedItem.value.id)
    isShowDeleteModal.value = false
    ast.fetchAssets() // Refresh data
  } catch (error) {
    alert('Failed to delete: ' + error.message)
  }
}

const applyFilter = () => {
  currentPage.value = 1
  ast.fetchAssets()
  isShowFilterModal.value = false
}

const resetFilter = () => {
  ast.filterCategory = ''
  currentPage.value = 1
  ast.fetchAssets()
  isShowFilterModal.value = false
}
</script>
