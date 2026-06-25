<template>
    <div class="flex items-center gap-2">
        <div
            class="text-white bg-linear-to-br from-blue-600 to-blue-800 w-10 h-10 rounded-lg flex items-center justify-center">
            <icon-warehouse />
        </div>
        <div class="flex flex-col">
            <p class="font-bold text-sm text-left text-black">WMS</p>
            <p class="text-xs text-left text-gray-500">Warehouse Management</p>
        </div>
    </div>
</template>

<script setup>
import IconWarehouse from './icons/IconWarehouse.vue';
</script>
