<template>
  <div class="flex flex-col gap-2 bg-white rounded-xl shadow-sm">
    <!-- Header: Title + Search + Add -->
    <div class="px-5 py-4 flex items-center justify-between">
      <h2 class="text-lg font-bold text-gray-900 m-0">Warehouse List</h2>
      <div class="flex items-center gap-3">
        <!-- Search -->
        <div class="relative flex items-center">
          <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            v-model="wh.search"
            type="text"
            placeholder="Search bins..."
            class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none w-60 transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400"
          />
        </div>
        <!-- Add Button -->
        <button
          class="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition cursor-pointer border-none"
          @click="openAddModal"
        >
          <icon-add class="w-4 h-4" />
          Add Warehouse
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full border-t border-gray-100">
      <!-- Placeholder -->
      <base-list-placeholder :is-fetching="wh.isFetching" />

      <!-- Base Table -->
      <base-table v-if="!wh.isFetching" :columns="columns" :data="wh.warehouses">
        <template #default="{ row }">
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">
            {{ row.warehouseNumber }}
          </td>
          <td class="px-5 py-2">
            <p class="text-sm font-semibold text-gray-900 m-0">{{ row.warehouseName }}</p>
          </td>
          <td class="px-5 py-2 text-left">
            <span class="inline-flex items-center gap-1 text-sm text-gray-600">
              <icon-location class="w-3.5 h-3.5 text-gray-400 shrink-0" />
              {{ row.warehousesLocation }}
            </span>
          </td>
          <td class="px-5 py-2 text-sm text-gray-500">{{ row.remarks }}</td>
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
        v-if="!wh.isFetching"
        :current="currentPage"
        :total="wh.total"
        :per-page="wh.perPage"
        label="warehouses"
        @change="currentPage = $event"
      />

      <!-- Add/Edit Modal -->
      <base-modal
        v-model="isShowAddEditModal"
        :title="isEditMode ? 'Edit Warehouse' : 'Add Warehouse'"
        :errorMsg="errorMsg"
      >
        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Warehouse Name</label>
            <input
              v-model="form.warehouseName"
              type="text"
              placeholder="e.g. Warehouse Name"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600"
            />
          </div>
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Warehouse Location</label>
            <input
              v-model="form.warehousesLocation"
              type="text"
              placeholder="e.g. Warehouse Location"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600"
            />
          </div>
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Remarks</label>
            <input
              v-model="form.remarks"
              type="text"
              placeholder="e.g. For warehouse use only"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600"
            />
          </div>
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
          <span class="font-semibold">{{ selectedItem.warehouseName }}</span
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
      <base-modal v-model="isShowViewModal" title="Warehouse Detail" width="480px">
        <div class="grid grid-cols-3 gap-x-4 gap-y-4">
          <!-- Row 1 -->
          <p class="text-sm text-gray-400 m-0">Warehouse Number</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.warehouseNumber }}
          </p>

          <!-- Row 2 -->
          <p class="text-sm text-gray-400 m-0">Warehouse Name</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.warehouseName }}
          </p>

          <!-- Row 3 -->
          <p class="text-sm text-gray-400 m-0">Location</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.warehousesLocation }}
          </p>

          <!-- Row 4 -->
          <p class="text-sm text-gray-400 m-0">Remarks</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">
            {{ selectedItem.remarks }}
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
import IconEye from '@/components/icons/IconEye.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconTrash from '@/components/icons/IconTrash.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconLocation from '@/components/icons/IconLocation.vue'
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseTable from '@/components/BaseTable.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useWarehouse } from '@/stores/warehouse'
import { storeToRefs } from 'pinia'

const wh = useWarehouse()
const { search, currentPage } = storeToRefs(wh)

const isShowAddEditModal = ref(false)
const isEditMode = ref(false)
const isShowViewModal = ref(false)
const isShowDeleteModal = ref(false)
const form = ref({
  warehouseName: '',
  remarks: '',
  warehousesLocation: '',
})
const selectedItem = ref(undefined)
const errorMsg = ref('')

let timeoutId = null

const columns = [
  { key: 'warehouseNumber', label: 'Warehouse Number', align: 'center' },
  { key: 'warehouseName', label: 'Warehouse Name', align: 'center' },
  { key: 'location', label: 'Location', align: 'center' },
  { key: 'remarks', label: 'Remarks', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'center' },
]

watch(search, () => {
  clearTimeout(timeoutId)

  timeoutId = setTimeout(() => {
    currentPage.value = 1
    wh.fetchWarehouses()
  }, 500)
})
watch(currentPage, () => wh.fetchWarehouses())

onMounted(() => {
  wh.fetchWarehouses()
})

const openAddModal = () => {
  errorMsg.value = ''
  isEditMode.value = false
  isShowAddEditModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''

  if (!form.value.warehouseName || !form.value.remarks || !form.value.warehousesLocation) {
    errorMsg.value = 'All fields are required'
    return
  }

  try {
    if (isEditMode.value) {
      await wh.updateWarehouse(form.value)
    } else {
      await wh.addWarehouse(form.value)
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
    await wh.deleteWarehouse(selectedItem.value.id)
  } catch (error) {
    alert('Failed to delete warehouse:', error.message)
  } finally {
    isShowDeleteModal.value = false
  }
}
</script>
