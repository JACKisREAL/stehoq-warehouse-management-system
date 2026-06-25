<template>
  <div
    class="flex items-center justify-between px-5 py-4 text-[13px] text-gray-500 border-t border-[#f0f0f0]"
  >
    <span
      >Showing <span class="font-semibold text-gray-700">{{ from }}-{{ to }}</span> of
      <span class="font-semibold text-gray-700">{{ total }}</span> {{ label }}</span
    >
    <div class="flex items-center gap-1">
      <button
        class="min-w-8 h-8 border border-gray-200 bg-white rounded-md text-[13px] text-gray-700 cursor-pointer px-2 transition-all duration-[0.12s] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-gray-100"
        :disabled="current === 1"
        @click="$emit('change', current - 1)"
      >
        <icon-arrow-left class="w-4 h-4" />
      </button>
      <template v-for="p in pages" :key="p">
        <span v-if="p === '...'" class="px-1 text-gray-400">...</span>
        <button
          v-else
          class="min-w-8 h-8 border rounded-md text-[13px] cursor-pointer px-2 transition-all duration-[0.12s] flex items-center justify-center"
          :class="
            p === current
              ? 'bg-blue-600 text-white border-blue-600 font-semibold'
              : 'bg-white text-gray-700 border-gray-200 enabled:hover:bg-gray-100'
          "
          @click="$emit('change', p)"
        >
          {{ p }}
        </button>
      </template>
      <button
        class="min-w-8 h-8 border border-gray-200 bg-white rounded-md text-[13px] text-gray-700 cursor-pointer px-2 transition-all duration-[0.12s] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-gray-100"
        :disabled="current === totalPages"
        @click="$emit('change', current + 1)"
      >
        <icon-arrow-right class="w-4 h-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import IconArrowLeft from './icons/IconArrowLeft.vue'
import IconArrowRight from './icons/IconArrowRight.vue'

const props = defineProps({
  current: { type: Number, default: 1 },
  total: { type: Number, default: 0 },
  perPage: { type: Number, default: 10 },
  label: { type: String, default: 'items' },
})
defineEmits(['change'])

const totalPages = computed(() => Math.ceil(props.total / props.perPage))
const from = computed(() => (props.total === 0 ? 0 : (props.current - 1) * props.perPage + 1))
const to = computed(() => Math.min(props.current * props.perPage, props.total))

const pages = computed(() => {
  const tp = totalPages.value
  if (tp <= 5) return Array.from({ length: tp }, (_, i) => i + 1)
  const c = props.current
  if (c <= 3) return [1, 2, 3, '...', tp]
  if (c >= tp - 2) return [1, '...', tp - 2, tp - 1, tp]
  return [1, '...', c - 1, c, c + 1, '...', tp]
})
</script>
