<script setup lang="ts">
import { computed } from 'vue';
import { useGroupedOrders } from '@/composables/useGroupedOrders';

const props = defineProps<{
  customerId?: string;
  search?: string;
}>();

const { orders, loading } = useGroupedOrders(props.customerId);

const filteredOrders = computed(() => {
  return orders.value.filter((order) => {
    if (!props.search) return true;
    return (
        order.address.toLowerCase().includes(props.search.toLowerCase()) ||
        order.customerName.toLowerCase().includes(props.search.toLowerCase())
    );
  });
});

function highlight(text: string, query?: string) {
  if (!query) return text;
  return text.replaceAll(query, `<mark>${query}</mark>`);
}
</script>

<template>
  <div>
    <div v-if="loading">Loading...</div>

    <div v-for="(order, index) in filteredOrders" :key="index" class="order-card">
      <div v-html="highlight(order.address, search)" />
      <div>{{ order.deliverySlot || 'No slot' }}</div>
      <div>{{ order.customerName }}</div>
    </div>
  </div>
</template>
