<template>
  <work-order-list :type="type" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WorkOrderList from '@/components/WorkOrderList.vue'

const route = useRoute()

const type = computed(() => route.query.category || 'Inbound')
</script>