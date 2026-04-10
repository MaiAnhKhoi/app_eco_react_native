import { httpClient } from "@/lib/httpClient";

export type CartItemResponse = {
  id: number;
  productId: number;
  productName?: string;
  imgSrc?: string;
  quantity: number;
  price: number;
  color?: string | null;
  variantId?: number | null;
};

export type CartResponse = {
  id: number;
  items: CartItemResponse[];
  totalPrice?: number;
};

export const cartApi = {
  getMyCart: (token: string) => httpClient.get<CartResponse>("/cart/my", { token }),
  addToCart: (
    token: string,
    payload: { productId: number; quantity: number; variantId?: number | null; color?: string | null }
  ) => httpClient.post<CartResponse>("/cart/items", payload, { token }),
  updateItem: (token: string, itemId: number, payload: { quantity?: number; variantId?: number | null }) =>
    httpClient.patch<CartResponse>(`/cart/items/${itemId}`, payload, { token }),
  removeItem: (token: string, itemId: number) =>
    httpClient.delete<CartResponse>(`/cart/items/${itemId}`, { token }),
};

