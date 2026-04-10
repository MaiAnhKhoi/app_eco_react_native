import { httpClient } from "@/lib/httpClient";

export type OrderSummary = {
  orderId: number;
  orderCode: string;
  status: string;
  paymentStatus: string;
  paymentMethod?: string;
  grandTotal: number;
  createdAt: string;
};

export type OrderSummaryPage = {
  content: OrderSummary[];
  totalElements: number;
  totalPages: number;
};

export const orderApi = {
  getMyOrders: (token: string, page: number = 0, size: number = 10) =>
    httpClient.get<OrderSummaryPage>(`/orders?page=${page}&size=${size}`, { token }),
};

