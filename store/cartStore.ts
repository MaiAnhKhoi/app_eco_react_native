import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type GuestCartItem = {
  productId: number;
  quantity: number;
  variantId?: number | null;
  color?: string | null;
  price?: number;
  productName?: string;
  imgSrc?: string;
};

type CartState = {
  guestItems: GuestCartItem[];
  setGuestItems: (next: GuestCartItem[] | ((prev: GuestCartItem[]) => GuestCartItem[])) => void;
  addGuestItem: (item: GuestCartItem) => void;
  updateGuestQty: (productId: number, qty: number, variantId?: number | null, color?: string | null) => void;
  removeGuestItem: (productId: number, variantId?: number | null, color?: string | null) => void;
  clearGuestCart: () => void;
  guestCount: () => number;
};

const sameKey = (a: GuestCartItem, b: Partial<GuestCartItem>) =>
  a.productId === b.productId &&
  (a.variantId ?? null) === (b.variantId ?? null) &&
  (a.color ?? null) === (b.color ?? null);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      guestItems: [],
      setGuestItems: (next) =>
        set((s) => ({ guestItems: typeof next === "function" ? (next as any)(s.guestItems) : next })),
      addGuestItem: (item) =>
        set((s) => {
          const idx = s.guestItems.findIndex((x) => sameKey(x, item));
          if (idx === -1) return { guestItems: [...s.guestItems, item] };
          const nextArr = [...s.guestItems];
          nextArr[idx] = { ...nextArr[idx], quantity: nextArr[idx].quantity + item.quantity };
          return { guestItems: nextArr };
        }),
      updateGuestQty: (productId, qty, variantId, color) =>
        set((s) => ({
          guestItems:
            qty <= 0
              ? s.guestItems.filter((x) => !sameKey(x, { productId, variantId, color }))
              : s.guestItems.map((x) =>
                  sameKey(x, { productId, variantId, color }) ? { ...x, quantity: qty } : x
                ),
        })),
      removeGuestItem: (productId, variantId, color) =>
        set((s) => ({ guestItems: s.guestItems.filter((x) => !sameKey(x, { productId, variantId, color })) })),
      clearGuestCart: () => set({ guestItems: [] }),
      guestCount: () => get().guestItems.reduce((sum, i) => sum + (i.quantity || 0), 0),
    }),
    {
      name: "cart_guest_v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ guestItems: s.guestItems }),
    }
  )
);

