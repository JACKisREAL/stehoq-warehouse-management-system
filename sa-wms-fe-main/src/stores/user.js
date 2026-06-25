import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as userApi from '@/services/user'
import * as authApi from '@/services/auth'

export const useUser = defineStore('user', () => {
  const users = ref([])
  const search = ref('')
  const currentPage = ref(1)
  const isFetching = ref(true)
  const total = ref(0)
  const perPage = ref(10)

  let nextId = 1

  const fetchUsers = async () => {
    isFetching.value = true
    try {
      const res = await userApi.getUsers({ page: currentPage.value, search: search.value })
      users.value = res.data
      total.value = res.pagination.total
    } catch (error) {
      throw new Error(error.message, { cause: error })
    } finally {
      isFetching.value = false
    }
  }

  const addUser = async (data) => {
    try {
      await authApi.register(data) // register creates the account
      fetchUsers()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const updateUser = async (data) => {
    try {
      await userApi.updateUser(data.id, data)
      fetchUsers()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const deleteUser = async (id) => {
    try {
      await userApi.deleteUser(id)
      fetchUsers()
    } catch (error) {
      throw new Error(error.message, { cause: error })
    }
  }

  const totalPages = computed(() => Math.ceil(total.value / perPage.value) || 1)
  const rangeStart = computed(() =>
    total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, total.value))

  return {
    users,
    search,
    currentPage,
    isFetching,
    total,
    perPage,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
    totalPages,
    rangeStart,
    rangeEnd,
  }
})
