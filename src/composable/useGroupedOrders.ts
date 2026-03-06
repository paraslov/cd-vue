import { ref, watchEffect } from 'vue';
import { fetchGroupedOrders, type OrderDto } from '@/api/orders';

export function useGroupedOrders(customerId: string | undefined) {
    const orders = ref<OrderDto[]>([]);
    const loading = ref(false);
    const error = ref('');

    watchEffect(async () => {
        if (!customerId) return;

        loading.value = true;
        error.value = '';

        const data = await fetchGroupedOrders(customerId);

        orders.value = data.sort((a, b) => {
            if (a.deliverySlot && b.deliverySlot) {
                return a.deliverySlot > b.deliverySlot ? 1 : -1;
            }
            return 0;
        });

        loading.value = false;
    });

    return { orders, loading, error };
}
