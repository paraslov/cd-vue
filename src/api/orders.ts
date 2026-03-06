import axios from 'axios';

export type OrderDto = {
    id: string;
    address: string;
    deliverySlot?: string; // формат не задокументирован
    customerName: string;
};

export async function fetchGroupedOrders(
    customerId: string
): Promise<OrderDto[]> {
    try {
        const response = await axios.get(
            `/api/orders/grouped?customerId=${customerId}`
        );
        return response.data.orders;
    } catch (e) {
        console.error('failed to fetch grouped orders', e);
        return [];
    }
}
