<template>
  <div class="flex flex-col gap-1.5 col-span-2">
    <label class="text-[13px] font-medium text-gray-700"
      >{{ label }}<span v-if="required" class="text-red-600">*</span></label
    >
    <select
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="px-3 py-2 border border-gray-200 rounded-lg text-[13.5px] outline-none transition focus:border-blue-600"
    >
      <option value="" disabled>Select {{ label }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup>
// komunikasi dari parent ke children; props
defineProps({
  label: {
    type: String,
    default: 'label',
  },
  modelValue: {
    type: String,
    default: '',
  },
  options: {
    type: Array,
    default: () => [],
  },
  required: {
    type: Boolean,
    default: false,
  },
})
// komunikasi dari children ke parents; emit
defineEmits(['update:modelValue'])
</script>
