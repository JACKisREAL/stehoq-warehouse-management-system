<template>
  <div class="w-full overflow-x-auto">
    <table class="w-full border-collapse text-sm">
      <thead>
        <tr class="border-b border-gray-200">
          <th
            v-for="col in columns"
            :key="col.key"
            :style="col.style"
            :class="[
              'px-5 bg-gray-50 border-b border-gray-100 py-3.5 text-sm font-semibold text-gray-400 whitespace-nowrap tracking-[0.01em]',
              col.align === 'center'
                ? 'text-center'
                : col.align === 'right'
                  ? 'text-right'
                  : 'text-left',
            ]"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, i) in data"
          :key="i"
          class="border-b border-gray-200 last:border-b-0 transition-colors duration-[0.12s] hover:bg-gray-50 [&>td]:px-5 [&>td]:py-3.5 [&>td]:text-gray-700 [&>td]:align-middle"
        >
          <slot :row="row" :index="i" />
        </tr>
        <tr v-if="!data.length">
          <td :colspan="columns.length" class="text-center text-gray-400 px-5 py-10 text-[13.5px]">
            No data found.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: { type: Array, required: true },
  data: { type: Array, default: () => [] },
})
</script>
