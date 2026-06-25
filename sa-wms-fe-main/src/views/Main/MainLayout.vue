<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Fullscreen loading overlay -->
    <Transition name="fade">
      <div
        v-if="isLoading"
        class="fixed inset-0 flex flex-col items-center justify-center z-9999 cursor-not-allowed backdrop-blur-sm"
        style="background: rgba(95, 95, 95, 0.75)"
      >
        <div
          class="w-9 h-9 rounded-full border-3 border-gray-200 border-t-primary animate-spin"
        ></div>
      </div>
    </Transition>

    <aside class="w-55 min-w-55 bg-white border-r border-gray-200 flex flex-col">
      <!-- Logo -->
      <div class="px-4 py-5 border-b border-gray-100">
        <logo-component />
      </div>

      <nav class="flex-1 flex flex-col gap-0.5 px-2.5 py-3">
        <!-- Nav Item Uncollapsed -->
        <router-link
          key="Dashboard"
          to="/"
          class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium text-gray-500 no-underline transition-all duration-150 hover:bg-gray-100 mb-2"
          active-class="nav-item--active"
          exact-active-class="nav-item--active"
        >
          <icon-dashboard />
          <span>Dashboard</span>
        </router-link>

        <div>
          <button
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium no-underline transition-all duration-150 cursor-pointer border-none"
            :class="
              isMasterDataActive
                ? 'bg-primary-dark text-white'
                : 'bg-transparent text-gray-500 hover:bg-gray-100'
            "
            @click="toggleMasterData = !toggleMasterData"
          >
            <icon-database />
            <span class="flex-1 text-left">Master Data</span>
            <icon-chevron-down :class="!toggleMasterData ? 'rotate-180' : ''" />
          </button>

          <!-- Child Items -->
          <div
            class="overflow-hidden transition-all duration-200"
            :class="toggleMasterData ? 'max-h-96 mt-0.5' : 'max-h-0'"
          >
            <div class="flex flex-col gap-0.5 pl-3">
              <router-link
                v-for="item in masterDataItems"
                :key="item.name"
                :to="item.to"
                class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium text-gray-500 no-underline transition-all duration-150 hover:bg-gray-100"
                active-class="nav-child--active"
                exact-active-class="nav-child--active"
              >
                <component :is="item.icon" class="w-4.5 h-4.5 shrink-0" />
                <span>{{ item.name }}</span>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Nav Work Order -->
        <div>
          <!-- Group Header -->
          <button
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium no-underline transition-all duration-150 cursor-pointer border-none"
            :class="
              isWorkOrderActive
                ? 'bg-primary-dark text-white'
                : 'bg-transparent text-gray-500 hover:bg-gray-100'
            "
            @click="toggleWorkOrder = !toggleWorkOrder"
          >
            <icon-work-order />
            <span class="flex-1 text-left">Work Order</span>
            <icon-chevron-down :class="!toggleWorkOrder ? 'rotate-180' : ''" />
          </button>

          <!-- Child Items -->
          <div
            class="overflow-hidden transition-all duration-200"
            :class="toggleWorkOrder ? 'max-h-96 mt-0.5' : 'max-h-0'"
          >
            <div class="flex flex-col gap-0.5 pl-3">
              <router-link
                v-for="item in workOrderItems"
                :key="item.name"
                :to="item.to"
                class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium text-gray-500 no-underline transition-all duration-150 hover:bg-gray-100"
                :class="isActiveWorkOrder(item.to.query.category) ? 'nav-child--active' : ''"
              >
                <component :is="item.icon" class="w-4.5 h-4.5 shrink-0" />
                <span>{{ item.name }}</span>
              </router-link>
            </div>
          </div>
        </div>

        <router-link
          to="/report-transaction"
          class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium text-gray-500 no-underline transition-all duration-150 hover:bg-gray-100 mt-2"
          active-class="nav-item--active"
          exact-active-class="nav-item--active"
        >
          <icon-document class="w-4.5 h-4.5 shrink-0" />
          <span>Report Transaction</span>
        </router-link>
      </nav>

      <div class="px-4 py-3.5 text-[11px] text-gray-400 border-t border-gray-100">
        Version 1.0.0
      </div>
    </aside>

    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Header -->
      <header class="bg-white border-b border-gray-200 px-7 py-4 flex items-center justify-between">
        <div>
          <h1 class="text-xl font-bold text-gray-900 m-0 mb-0.5">{{ pageTitle }}</h1>
          <p class="text-[13px] text-gray-500 m-0">{{ pageSubtitle }}</p>
        </div>

        <div class="flex items-center gap-3.5">
          <div
            class="relative shrink-0 w-9 h-9 rounded-full cursor-pointer flex items-center justify-center bg-linear-to-br from-primary to-primary-dark"
            ref="avatarRef"
            @click="handleToggleAvatar"
          >
            <span class="text-white font-semibold text-xs select-none">{{ auth.userInitial }}</span>

            <!-- Dropdown -->
            <div
              v-if="toggleAvatar"
              class="absolute top-[calc(100%+10px)] right-0 bg-white border border-gray-200 rounded-xl overflow-hidden z-100 min-w-40"
              style="box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1)"
              @click.stop
            >
              <button
                class="flex items-center gap-2 w-full px-3.5 py-2.5 bg-transparent border-none text-[13.5px] font-[inherit] text-red-500 cursor-pointer text-left transition-colors hover:bg-red-50"
                @click="handleLogout"
              >
                <icon-logout />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-7">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import IconAsset from '@/components/icons/IconAsset.vue'
import IconBin from '@/components/icons/IconBin.vue'
import IconChevronDown from '@/components/icons/IconChevronDown.vue'
import IconDashboard from '@/components/icons/IconDashboard.vue'
import IconDatabase from '@/components/icons/IconDatabase.vue'
import IconDocument from '@/components/icons/IconDocument.vue'
import IconInbound from '@/components/icons/IconInbound.vue'
import IconLogout from '@/components/icons/IconLogout.vue'
import IconOutbound from '@/components/icons/IconOutbound.vue'
import IconSupplier from '@/components/icons/IconSupplier.vue'
import IconUser from '@/components/icons/IconUser.vue'
import IconWarehouse from '@/components/icons/IconWarehouse.vue'
import IconWorkOrder from '@/components/icons/IconWorkOrder.vue'
import LogoComponent from '@/components/LogoComponent.vue'
import { useAuth } from '@/stores/auth'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const auth = useAuth()

const toggleAvatar = ref(false)
const isLoading = ref(false)
const avatarRef = ref(null)
const toggleMasterData = ref(false)
const toggleWorkOrder = ref(false)

const masterDataItems = [
  { name: 'Warehouse', to: '/warehouse', icon: IconWarehouse },
  { name: 'StorageBin', to: '/storage-bin', icon: IconBin },
  { name: 'Asset', to: '/asset', icon: IconAsset },
  { name: 'Supplier', to: '/supplier', icon: IconSupplier },
  { name: 'User', to: '/user', icon: IconUser },
]

const workOrderItems = [
  {
    name: 'Inbound',
    to: { path: '/work-order', query: { category: 'Inbound' } },
    icon: IconInbound,
  },
  {
    name: 'Outbound',
    to: { path: '/work-order', query: { category: 'Outbound' } },
    icon: IconOutbound,
  },
]

const masterDataPaths = masterDataItems.map((i) => i.to)

// Buka group otomatis kalau salah satu child sedang aktif
const isMasterDataActive = computed(() => masterDataPaths.some((p) => route.path.startsWith(p)))

const isWorkOrderActive = computed(() => route.path.includes('/work-order'))

const isActiveWorkOrder = (category) => {
  return route.path.includes('/work-order') && route.query.category === category
}

watch(
  isMasterDataActive,
  (val) => {
    if (val) toggleMasterData.value = true
  },
  { immediate: true },
)

watch(
  isWorkOrderActive,
  (val) => {
    if (val) toggleWorkOrder.value = true
  },
  { immediate: true },
)

const handleToggleAvatar = () => (toggleAvatar.value = !toggleAvatar.value)

const handleLogout = async () => {
  isLoading.value = true

  try {
    await auth.logout()
    router.go(0)
  } catch (error) {
    alert('Logout Gagal: ' + error)
  } finally {
    isLoading.value = false
  }
}

const handleClickOutside = (e) => {
  if (avatarRef.value && !avatarRef.value.contains(e.target)) {
    toggleAvatar.value = false
  }
}

const getPageMeta = (currentRoute) => {
  const path = currentRoute.path
  const category = currentRoute.query.category

  const meta = {
    '/': { title: 'Dashboard', subtitle: 'Welcome back to your warehouse management system' },
    '/warehouse': {
      title: 'Masterdata Warehouse',
      subtitle: 'Manage warehouse locations and configurations',
    },
    '/storage-bin': {
      title: 'Masterdata Storage Bin',
      subtitle: 'Manage warehouse storage bin locations and allocations',
    },
    '/asset': { title: 'Masterdata Asset', subtitle: 'Manage your warehouse assets' },
    '/supplier': {
      title: 'Masterdata Supplier',
      subtitle: 'Manage your suppliers and their information',
    },
    '/user': {
      title: 'Masterdata User',
      subtitle: 'Manage system users and their access permissions',
    },
    '/report-transaction': {
      title: 'Report Transaction',
      subtitle: 'View and monitor all asset transactions history',
    },
    '/work-order-process': {
      title: category === 'Outbound' ? 'Work Order Outbound Process' : 'Work Order Inbound Process',
      subtitle:
        category === 'Outbound'
          ? 'Manage and track work order outbound processes'
          : 'Manage and track work order inbound processes',
    },
    '/work-order': {
      title: category === 'Outbound' ? 'Work Order Outbound' : 'Work Order Inbound',
      subtitle:
        category === 'Outbound'
          ? 'Manage and track outbound warehouse operations.'
          : 'Manage and track inbound warehouse operations.',
    },
  }

  return meta[path] || { title: 'Page', subtitle: '' }
}

const currentPageMeta = computed(() => getPageMeta(route))
const pageTitle = computed(() => currentPageMeta.value.title)
const pageSubtitle = computed(() => currentPageMeta.value.subtitle)

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
.nav-item--active {
  background: #1d4ed8; /* Sesuaikan dengan warna primary-dark Anda */
  color: #fff !important;
}

.nav-child--active {
  background: #e3efff;
  color: var(--color-primary-dark);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
