<template>
  <div class="flex flex-col bg- bg-white rounded-xl">
    <!-- Header Search Filter -->
    <div class="px-5 py-4 flex items-center justify-between shadow-sm">
      <h2 class="text-lg font-bold text-gray-900 m-0">Supplier List</h2>
      <div class="flex items-center gap-3">
        <div class="relative flex items-center">
          <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            v-model="search"
            type="text"
            placeholder="Search suppliers..."
            class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none w-64 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>
        <select
          v-model="selectedCategory"
          class="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none bg-white cursor-pointer"
        >
          <option value="">All Categories</option>
          <option v-for="category in categoryOptions" :key="category.value" :value="category.value">
            {{ category.label }}
          </option>
        </select>
        <button
          @click="openAddModal"
          class="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition border-none cursor-pointer"
        >
          <icon-add class="w-4 h-4" />
          Add Supplier
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full border-t border-gray-100">
      <!-- Placeholder -->
      <base-list-placeholder :is-fetching="isFetching" />

      <!-- Base Table -->
      <base-table v-if="!isFetching" :columns="columns" :data="suppliers">
        <template #default="{ row }">
          <td class="px-5 py-4 text-center text-sm text-gray-600 font-medium">
            {{ row.supplierNumber }}
          </td>
          <td class="px-5 py-4">
            <p class="text-sm font-bold text-gray-900 m-0">
              {{ row.supplierName }}
            </p>
          </td>
          <td class="px-5 py-4 text-center">
            <span
              :class="{
                'bg-green-100 text-green-600': row.supplierCategory === 'Local',
                'bg-blue-100 text-blue-600': row.supplierCategory === 'Import',
              }"
              class="px-2.5 py-1 rounded-full text-[10px] font-bold flex rows-center justify-center gap-1 w-20 mx-auto"
            >
              <icon-location v-if="row.supplierCategory === 'Local'" class="w-3 h-3" />
              <icon-globe v-else class="w-3 h-3" />
              {{ row.supplierCategory }}
            </span>
          </td>
          <td class="px-5 py-4 text-sm text-gray-500 max-w-xs truncate">
            {{ row.address }}
          </td>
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

      <!-- Base Pagination -->
      <base-pagination
        v-if="!isFetching"
        :current="currentPage"
        :total="total"
        :per-page="perPage"
        label="suppliers"
        @change="currentPage = $event"
      />

      <!-- Add/Edit Modal -->
      <base-modal
        v-model="isShowAddEditModal"
        :title="isEditMode ? 'Edit Supplier' : 'Add Supplier'"
        :errorMsg="errorMsg"
      >
        <div class="grid grid-cols-2 gap-4">
          <base-input
            label="Supplier Name"
            v-model="form.supplierName"
            placeholder="e.g. Supplier Name"
            required
          />
          <base-select-input
            label="Category"
            v-model="form.supplierCategory"
            :options="categoryOptions"
            required
          />
          <base-input label="Address" v-model="form.address" placeholder="e.g. Supplier Address" />
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowAddEditModal = false"
          >
            Cancel
          </button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-blue-700"
            @click="handleSave"
          >
            {{ !isEditMode ? 'Submit' : 'Save Changes' }}
          </button>
        </template>
      </base-modal>

      <!-- Delete Modal -->
      <base-modal v-model="isShowDeleteModal" title="Confirm Delete">
        <p class="text-sm text-gray-700">
          Are you sure you want to delete
          <span class="font-semibold">{{ selectedItem.supplierName }}</span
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
            class="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-red-700"
            @click="handleDelete"
          >
            Delete
          </button>
        </template>
      </base-modal>

      <!-- View Modal -->
      <base-modal v-model="isShowViewModal" title="Supplier Detail" width="480px">
        <div class="grid grid-cols-3 gap-x-4 gap-y-4">
          <!-- Row 1 -->
          <p class="text-sm text-gray-400 m-0">Supplier Number</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.supplierNumber }}
          </p>

          <!-- Row 2 -->
          <p class="text-sm text-gray-400 m-0">Supplier Name</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.supplierName }}
          </p>

          <!-- Row 3 -->
          <p class="text-sm text-gray-400 m-0">Category</p>
          <span
            :class="{
              'bg-green-100 text-green-600': selectedItem.supplierCategory === 'Local',
              'bg-blue-100 text-blue-600': selectedItem.supplierCategory === 'Import',
            }"
            class="px-2.5 py-1 rounded-full text-[10px] font-bold w-fit flex items-center gap-1 col-span-2"
          >
            <icon-location v-if="selectedItem.supplierCategory === 'Local'" class="w-3 h-3" />
            <icon-globe v-else class="w-3 h-3" />
            {{ selectedItem.supplierCategory }}
          </span>

          <!-- Row 4 -->
          <p class="text-sm text-gray-400 m-0">Address</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.address }}
          </p>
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
    </div>
  </div>
</template>

<script setup>
import { watch, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useSupplier } from '@/stores/supplier'

import IconEye from '@/components/icons/IconEye.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconTrash from '@/components/icons/IconTrash.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconLocation from '@/components/icons/IconLocation.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseTable from '@/components/BaseTable.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseModal from '@/components/BaseModal.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelectInput from '@/components/BaseSelectInput.vue'

//  Script Setup
const supplierStore = useSupplier()

const { suppliers, search, currentPage, total, selectedCategory } = storeToRefs(supplierStore)

const isShowAddEditModal = ref(false)
const isEditMode = ref(false)
const isShowViewModal = ref(false)
const isShowDeleteModal = ref(false)
const form = ref({
  supplierName: '',
  supplierCategory: '',
  address: '',
})
const selectedItem = ref(undefined)
const errorMsg = ref('')

const categoryOptions = [
  {
    label: 'Local',
    value: 'Local',
  },
  {
    label: 'Import',
    value: 'Import',
  },
]
const columns = [
  { key: 'supplierNumber', label: 'Supplier Number', align: 'center' },
  { key: 'supplierName', label: 'Supplier Name', align: 'center' },
  { key: 'category', label: 'Category', align: 'center' },
  { key: 'address', label: 'Address', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'center' },
]
let timeoutId = null

watch([search, selectedCategory], () => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    currentPage.value = 1
    supplierStore.fetchSuppliers()
  }, 500)
})

watch(currentPage, () => supplierStore.fetchSuppliers())

onMounted(() => supplierStore.fetchSuppliers())

const openAddModal = () => {
  errorMsg.value = ''
  isEditMode.value = false
  form.value = {
    supplierName: '',
    supplierCategory: '',
    address: '',
  }
  isShowAddEditModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''

  if (!form.value.supplierName || !form.value.supplierCategory) {
    errorMsg.value = 'All fields are required'
    return
  }

  try {
    if (isEditMode.value) {
      await supplierStore.updateSupplier(form.value)
    } else {
      await supplierStore.addSupplier(form.value)
    }

    isShowAddEditModal.value = false
  } catch (error) {
    errorMsg.value = error.message
  }
}

const openViewModal = (item) => {
  selectedItem.value = item
  isShowViewModal.value = true
}

const openEditModal = (item) => {
  errorMsg.value = ''
  form.value = { ...item }
  isEditMode.value = true
  isShowAddEditModal.value = true
}

const openDeleteModal = (item) => {
  selectedItem.value = item
  isShowDeleteModal.value = true
}

const handleDelete = async () => {
  try {
    await supplierStore.deleteSupplier(selectedItem.value.id)
  } catch (error) {
    alert('Failed to delete supplier:', error.message)
  } finally {
    isShowDeleteModal.value = false
  }
}
</script>
