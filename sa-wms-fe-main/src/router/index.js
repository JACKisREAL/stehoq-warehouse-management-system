import { createRouter, createWebHistory } from 'vue-router'

import AssetView from '@/views/AssetView.vue'
import DashboardView from '@/views/DashboardView.vue'
import LoginView from '@/views/LoginView.vue'
import MainLayout from '@/views/Main/MainLayout.vue'
import ReportTransactionView from '@/views/ReportTransactionView.vue'
import StorageBinView from '@/views/StorageBinView.vue'
import SupplierView from '@/views/SupplierView.vue'
import UserView from '@/views/UserView.vue'
import WarehouseView from '@/views/WarehouseView.vue'
import WorkOrderProcessView from '@/views/WorkOrderProcessView.vue'
import WorkOrderView from '@/views/WorkOrderView.vue'
import { useAuth } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL_API),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/',
      name: 'Main',
      component: MainLayout,
      meta: { auth: true },
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: DashboardView,
        },
        {
          path: 'warehouse',
          name: 'Warehouse',
          component: WarehouseView,
        },
        {
          path: 'storage-bin',
          name: 'StorageBin',
          component: StorageBinView,
        },
        {
          path: 'asset',
          name: 'Asset',
          component: AssetView,
        },
        {
          path: 'supplier',
          name: 'Supplier',
          component: SupplierView,
        },
        {
          path: 'user',
          name: 'User',
          component: UserView,
        },
        {
          path: 'work-order-process',
          name: 'WorkOrderProcess',
          component: WorkOrderProcessView,
        },
        {
          path: 'work-order',
          name: 'WorkOrder',
          component: WorkOrderView,
        },
        {
          path: 'report-transaction',
          name: 'ReportTransaction',
          component: ReportTransactionView,
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

// navigation guards
router.beforeEach((to, from, next) => {
  // get auth state
  const loggedIn = useAuth().isLoggedIn
  // if target route requires auth & no logged in user
  // redirect to login
  if (to.meta.auth && !loggedIn) {
    next({ name: 'Login' })
  } else if (to.path === '/profile' && loggedIn) {
    next({ name: 'Authenticated', params: { id: useAuth().getUser.id } })
  } else {
    // else then proceeds
    next()
  }
})

export default router
