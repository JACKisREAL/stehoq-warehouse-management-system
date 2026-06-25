<template>
  <span
    class="inline-flex items-center px-2.5 py-0.75 rounded-full text-xs font-medium"
    :class="{
      'bg-blue-50 text-blue-600': category.includes('Large'),
      'bg-green-50 text-green-600': category.includes('Medium'),
      'bg-yellow-100 text-yellow-600': category.includes('Small'),
    }"
  >
    {{ category }}
  </span>
</template>

<script setup>
defineProps({
  category: String,
})
</script>
