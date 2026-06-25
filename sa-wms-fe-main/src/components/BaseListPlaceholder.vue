<template>
    <template v-if="isFetching">
        <tr v-for="n in perPage" :key="'skeleton-' + n"
            class="border-b border-gray-100 animate-pulse">
            <td class="px-5 py-4">
                <div class="h-4 w-16 mx-auto bg-gray-200 rounded"></div>
            </td>
            <td class="px-5 py-4">
                <div class="h-4 w-48 bg-gray-200 rounded mb-1.5"></div>
                <div class="h-3 w-24 bg-gray-200 rounded"></div>
            </td>
            <td class="px-5 py-4">
                <div class="h-4 w-28 mx-auto bg-gray-200 rounded"></div>
            </td>
            <td class="px-5 py-4">
                <div class="h-4 w-64 bg-gray-200 rounded"></div>
            </td>
            <td class="px-5 py-4">
                <div class="h-4 w-16 mx-auto bg-gray-200 rounded"></div>
            </td>
        </tr>
    </template>
</template>

<script setup>
defineProps({
    isFetching: Boolean,
})

const perPage = 5
</script>