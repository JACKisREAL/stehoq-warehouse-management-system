<template>
  <!-- login-page -->
  <div
    class="flex flex-1 flex-col items-center justify-center relative overflow-hidden"
    style="background: linear-gradient(145deg, #e8f0fe 0%, #f0f4ff 40%, #ddeeff 100%)"
  >
    <!-- bg-circle bottom-left -->
    <div
      class="absolute rounded-full pointer-events-none"
      style="
        width: 340px;
        height: 340px;
        bottom: -80px;
        left: -80px;
        background: rgba(99, 149, 255, 0.12);
      "
    ></div>

    <!-- bg-circle top-right -->
    <div
      class="absolute rounded-full pointer-events-none"
      style="
        width: 220px;
        height: 220px;
        top: -60px;
        right: -40px;
        background: rgba(99, 149, 255, 0.08);
      "
    ></div>

    <!-- Card -->
    <div
      class="bg-white rounded-2xl w-full max-w-105 relative z-10 flex flex-col items-center text-center px-8 py-10"
      style="box-shadow: 0 8px 32px rgba(60, 90, 180, 0.1)"
    >
      <!-- Logo -->
      <logo-component class="mb-6" />

      <h1 class="text-2xl font-bold text-gray-900 m-0 mb-1.5">Sign In</h1>
      <p class="text-sm text-gray-500 m-0 mb-6">Welcome back! Please sign in to your account.</p>

      <!-- Error alert -->
      <div
        v-if="errorMsg"
        class="w-full bg-red-50 border border-red-200 text-red-600 rounded-lg px-3.5 py-2.5 text-xs mb-4 text-left"
      >
        {{ errorMsg }}
      </div>

      <!-- Form -->
      <div class="w-full flex flex-col gap-4">
        <!-- Email -->
        <div class="flex flex-col gap-1.5 text-left">
          <label class="text-xs font-semibold text-gray-700">Email Address</label>
          <div class="relative flex items-center">
            <span class="absolute left-3 text-gray-400 flex items-center pointer-events-none">
              <icon-email />
            </span>
            <input
              v-model="data.email"
              type="email"
              placeholder="Enter your email"
              required
              class="w-full pl-9 pr-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white outline-none transition-all placeholder:text-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="flex flex-col gap-1.5 text-left">
          <label class="text-xs font-semibold text-gray-700">Password</label>
          <div class="relative flex items-center">
            <span class="absolute left-3 text-gray-400 flex items-center pointer-events-none">
              <icon-lock />
            </span>
            <input
              v-model="data.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Enter your password"
              @keyup.enter="handleLogin"
              required
              class="w-full pl-9 pr-9 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white outline-none transition-all placeholder:text-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 text-gray-400 flex items-center p-0 bg-transparent border-none cursor-pointer hover:text-gray-500 transition-colors"
            >
              <icon-eye v-if="!showPassword" />
              <icon-eye-slash v-else />
            </button>
          </div>
        </div>

        <!-- Submit -->
        <button
          @click="handleLogin"
          :disabled="loading"
          class="w-full py-2.5 mt-1 bg-primary hover:bg-primary-hover active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-lg flex items-center justify-center transition-all cursor-pointer border-none"
        >
          <span
            v-if="loading"
            class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
          ></span>
          <span v-else>Login</span>
        </button>

        <!-- Hide register for now, since we don't have registration yet. -->
        <!-- Sign up -->
        <!-- <p class="text-xs text-gray-500 mt-1 mb-0">
                    Don't have an account?
                    <router-link to="/register" class="text-blue-600 font-semibold no-underline hover:underline">Sign up
                        here</router-link>
                </p> -->
      </div>
    </div>

    <!-- Footer -->
    <p class="relative z-10 mt-6 text-xs text-gray-400">© 2026 WMS. All rights reserved.</p>
  </div>
</template>

<script setup>
import IconEmail from '@/components/icons/IconEmail.vue'
import IconEye from '@/components/icons/IconEye.vue'
import IconEyeSlash from '@/components/icons/IconEyeSlash.vue'
import IconLock from '@/components/icons/IconLock.vue'
import LogoComponent from '@/components/LogoComponent.vue'
import { useAuth } from '@/stores/auth'
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const auth = useAuth()
const router = useRouter()

const loading = ref(false)
const showPassword = ref(false)
const errorMsg = ref(undefined)
const data = ref({
  email: '',
  password: '',
})

watch(
  data,
  () => {
    if (errorMsg.value != undefined) errorMsg.value = undefined
  },
  { deep: true },
)

const handleLogin = async () => {
  if (!data.value.email || !data.value.password) {
    errorMsg.value = 'Email dan password wajib diisi.'
    return
  }
  loading.value = true

  try {
    await auth.login(data.value)
    console.log('Login successful:', auth.isLoggedIn)
    router.replace('/')
  } catch (error) {
    errorMsg.value = `Login Gagal: ${error}`
  } finally {
    loading.value = false
  }
}
</script>
