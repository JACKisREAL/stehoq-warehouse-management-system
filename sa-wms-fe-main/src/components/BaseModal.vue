<template>
  <teleport to="body">
    <transition name="modal-fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 bg-black/35 flex items-center justify-center z-1000 backdrop-blur-[2px]"
        @mousedown.self="closeable && $emit('update:modelValue', false)"
      >
        <div
          class="modal-box bg-white rounded-[14px] shadow-[0_20px_60px_rgba(0,0,0,0.18)] max-h-[90vh] flex flex-col overflow-hidden"
          :style="{ width: width }"
        >
          <div
            v-show="title != ''"
            class="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100"
          >
            <h3 class="text-base font-bold text-gray-900 m-0">{{ title }}</h3>
            <button
              class="bg-transparent border-none text-sm text-gray-400 cursor-pointer px-1.5 py-1 rounded-md transition-all duration-[0.12s] hover:bg-gray-100 hover:text-gray-700"
              @click="$emit('update:modelValue', false)"
            >
              ✕
            </button>
          </div>
          <div class="px-6 py-5 overflow-y-auto flex-1">
            <div
              v-if="errorMsg"
              class="w-full bg-red-50 border border-red-200 text-red-600 rounded-lg px-3.5 py-2.5 text-xs mb-4 text-left"
            >
              {{ errorMsg }}
            </div>
            <slot />
          </div>
          <div
            v-if="$slots.footer"
            class="px-6 py-4 border-t border-gray-100 flex justify-end gap-2.5"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  title: { type: String, default: '' },
  width: { type: String, default: '520px' },
  errorMsg: { type: String, default: '' },
  closeable: { type: Boolean, default: true },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-box,
.modal-fade-leave-active .modal-box {
  transition: transform 0.2s ease;
}

.modal-fade-enter-from .modal-box {
  transform: translateY(-12px) scale(0.97);
}

.modal-fade-leave-to .modal-box {
  transform: translateY(8px) scale(0.97);
}
</style>
