<template>
  <div class="flex flex-col gap-2 bg-white rounded-xl" style="box-shadow: 0 1px 4px rgba(0,0,0,0.06)">
    <!-- Header: Title + Search + Add -->
    <div class="px-5 py-4 flex items-center justify-between">
      <h2 class="text-lg font-bold text-gray-900 m-0">User List</h2>
      <div class="flex items-center gap-3">
        <!-- Search -->
        <div class="relative flex items-center">
          <icon-search class="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input v-model="user.search" type="text" placeholder="Search users..."
            class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none w-60 transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400" />
        </div>
        <!-- Add Button -->
        <button
          class="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition cursor-pointer border-none"
          @click="openAddModal">
          <icon-add class="w-4 h-4" />
          Add User
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="w-full border-t border-gray-100">
      <!-- Placeholder -->
      <base-list-placeholder :is-fetching="user.isFetching" />

      <!-- Base Table -->
      <base-table v-if="!user.isFetching" :columns="columns" :data="user.users">
        <template #default="{ row }">
          <td class="px-5 py-2 text-center text-sm font-medium text-gray-700">{{ row.userNumber }}</td>
          <td class="px-5 py-2">
            <div class="flex items-center gap-2.5">
              <div
                class="w-7 h-7 rounded-full bg-gray-400 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {{ getInitial(row.userName) }}
              </div>
              <p class="text-sm font-semibold text-gray-900 m-0">{{ row.userName }}</p>
            </div>
          </td>
          <td class="px-5 py-2 text-left text-sm text-gray-600">{{ row.email }}</td>
          <td class="px-5 py-2 text-center text-sm text-gray-500">{{ row.phoneNumber || '–' }}</td>
          <td class="px-5 py-2">
            <div class="flex items-center justify-center gap-3">
              <button @click="openViewModal(row)"
                class="text-blue-500 hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-none p-0">
                <icon-eye class="w-5 h-5" />
              </button>
              <button @click="openEditModal(row)"
                class="text-green-500 hover:text-green-700 transition-colors cursor-pointer bg-transparent border-none p-0">
                <icon-edit class="w-5 h-5" />
              </button>
              <button @click="openDeleteModal(row)"
                class="text-red-500 hover:text-red-700 transition-colors cursor-pointer bg-transparent border-none p-0">
                <icon-trash class="w-5 h-5" />
              </button>
            </div>
          </td>
        </template>
      </base-table>

      <!-- Base Pagination -->
      <base-pagination v-if="!user.isFetching" :current="currentPage" :total="user.total" :per-page="user.perPage"
        label="users" @change="currentPage = $event" />

      <!-- Add/Edit Modal -->
      <base-modal v-model="isShowAddEditModal" :title="isEditMode ? 'Edit User' : 'Add User'" :errorMsg="errorMsg">
        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Full Name</label>
            <input v-model="form.userName" type="text" placeholder="e.g. Sarah Johnson"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600" />
          </div>
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Email</label>
            <input v-model="form.email" type="email" placeholder="email@company.com"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600" />
          </div>
          <div class="flex flex-col gap-1.5 col-span-2">
            <label class="text-[13px] font-medium text-gray-700">Phone Number</label>
            <input v-model="form.phoneNumber" type="text" placeholder="+1 (555) 000-0000"
              class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600" />
          </div>

          <!-- Password fields — only show on Add mode -->
          <template v-if="!isEditMode">
            <div class="flex flex-col gap-1.5 col-span-2">
              <label class="text-[13px] font-medium text-gray-700">Password</label>
              <div class="relative flex items-center">
                <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="Enter password"
                  class="w-full px-3 py-2.25 pr-9 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600" />
                <button type="button" @click="showPassword = !showPassword"
                  class="absolute right-3 text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-500 transition-colors p-0 flex items-center">
                  <icon-eye v-if="!showPassword" class="w-4 h-4" />
                  <icon-eye-slash v-else class="w-4 h-4" />
                </button>
              </div>
            </div>
            <div class="flex flex-col gap-1.5 col-span-2">
              <label class="text-[13px] font-medium text-gray-700">Confirm Password</label>
              <div class="relative flex items-center">
                <input v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Re-enter password"
                  class="w-full px-3 py-2.25 pr-9 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600" />
                <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute right-3 text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-500 transition-colors p-0 flex items-center">
                  <icon-eye v-if="!showConfirmPassword" class="w-4 h-4" />
                  <icon-eye-slash v-else class="w-4 h-4" />
                </button>
              </div>
            </div>
          </template>
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowAddEditModal = false">Cancel</button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-blue-700"
            @click="handleSave">{{ !isEditMode ? 'Submit' : 'Save Changes' }}</button>
        </template>
      </base-modal>

      <!-- Delete Modal -->
      <base-modal v-model="isShowDeleteModal" title="Confirm Delete">
        <p class="text-sm text-gray-700">Are you sure you want to delete <span class="font-semibold">{{
          selectedItem?.userName }}</span>?</p>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowDeleteModal = false">Cancel</button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer font-[inherit] transition-colors duration-[0.12s] hover:bg-red-700"
            @click="handleDelete">Delete</button>
        </template>
      </base-modal>

      <!-- View Modal -->
      <base-modal v-model="isShowViewModal" title="User Detail" width="480px">
        <div v-if="selectedItem" class="grid grid-cols-3 gap-x-4 gap-y-4">
          <!-- Row 1 -->
          <p class="text-sm text-gray-400 m-0">User Number</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">{{ selectedItem.userNumber }}</p>

          <!-- Row 2 -->
          <p class="text-sm text-gray-400 m-0">Full Name</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">{{ selectedItem.userName }}</p>

          <!-- Row 3 -->
          <p class="text-sm text-gray-400 m-0">Email</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">{{ selectedItem.email }}</p>

          <!-- Row 4 -->
          <p class="text-sm text-gray-400 m-0">Phone Number</p>
          <p class="text-sm font-semibold col-span-2 text-gray-900 m-0">{{ selectedItem.phoneNumber || '–' }}</p>
        </div>
        <template #footer>
          <button
            class="px-4.5 py-2 border border-gray-200 bg-white rounded-lg text-[13px] font-medium text-gray-700 cursor-pointer font-[inherit]"
            @click="isShowViewModal = false">Close</button>
        </template>
      </base-modal>
    </div>
  </div>
</template>

<script setup>
import { watch, onMounted, ref } from 'vue'
import IconEye from '@/components/icons/IconEye.vue'
import IconEyeSlash from '@/components/icons/IconEyeSlash.vue'
import IconEdit from '@/components/icons/IconEdit.vue'
import IconTrash from '@/components/icons/IconTrash.vue'
import IconAdd from '@/components/icons/IconAdd.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import BaseListPlaceholder from '@/components/BaseListPlaceholder.vue'
import BaseTable from '@/components/BaseTable.vue'
import BasePagination from '@/components/BasePagination.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useUser } from '@/stores/user'
import { storeToRefs } from 'pinia'

const user = useUser()
const { search, currentPage } = storeToRefs(user)

const isShowAddEditModal = ref(false)
const isEditMode = ref(false)
const isShowViewModal = ref(false)
const isShowDeleteModal = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const form = ref({
  userName: '',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
})
const selectedItem = ref(undefined)
const errorMsg = ref('')

let timeoutId = null

const columns = [
  { key: 'userNumber', label: 'User Number', align: 'center' },
  { key: 'userName', label: 'User Name', align: 'center' },
  { key: 'email', label: 'Email', align: 'center' },
  { key: 'phoneNumber', label: 'Phone Number', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'center' },
]

function getInitial(name) {
  return name ? name.trim().charAt(0).toUpperCase() : '?'
}

watch(search, () => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    currentPage.value = 1
    user.fetchUsers()
  }, 500)
})
watch(currentPage, () => user.fetchUsers())

onMounted(() => {
  user.fetchUsers()
})

const openAddModal = () => {
  form.value = { userName: '', email: '', phoneNumber: '', password: '', confirmPassword: '' }
  errorMsg.value = ''
  showPassword.value = false
  showConfirmPassword.value = false
  isEditMode.value = false
  isShowAddEditModal.value = true
}

const handleSave = async () => {
  errorMsg.value = ''

  if (!form.value.userName || !form.value.email) {
    errorMsg.value = 'Full name and email are required'
    return
  }

  if (!isEditMode.value) {
    if (!form.value.password) {
      errorMsg.value = 'Password is required'
      return
    }
    if (form.value.password.length < 8) {
      errorMsg.value = 'Password must be at least 8 characters'
      return
    }
    if (form.value.password !== form.value.confirmPassword) {
      errorMsg.value = 'Passwords do not match'
      return
    }
  }

  try {
    if (isEditMode.value) {
      await user.updateUser(form.value)
    } else {
      const payload = { ...form.value }
      await user.addUser(payload)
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
  form.value = { ...item, password: '', confirmPassword: '' }
  errorMsg.value = ''
  showPassword.value = false
  showConfirmPassword.value = false
  isEditMode.value = true
  isShowAddEditModal.value = true
}

const openDeleteModal = (item) => {
  selectedItem.value = item
  isShowDeleteModal.value = true
}

const handleDelete = async () => {
  try {
    await user.deleteUser(selectedItem.value.id)
  } catch (error) {
    alert('Failed to delete user:', error.message)
  } finally {
    isShowDeleteModal.value = false
  }
}
</script>
