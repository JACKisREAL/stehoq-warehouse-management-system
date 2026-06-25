<template>
  <div class="flex flex-col gap-1.5 col-span-2">
    <label class="text-[13px] font-medium text-gray-700">
      {{ label }}<span v-if="required" class="text-red-600">*</span>
    </label>
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="!disabled && $emit('update:modelValue', $event.target.value)"
      class="px-3 py-2.25 border border-gray-200 rounded-lg text-[13.5px] text-gray-900 outline-none font-[inherit] transition-colors duration-[0.12s] focus:border-blue-600"
      :class="{ 'bg-gray-100 text-gray-400 cursor-not-allowed': disabled }"
    />
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, default: 'label' },
  placeholder: { type: String, default: 'Placeholder' },
  modelValue: { type: String, default: '' },
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'password'].includes(value),
  },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }, 
})

defineEmits(['update:modelValue'])
</script>