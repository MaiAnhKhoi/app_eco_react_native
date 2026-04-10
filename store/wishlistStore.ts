import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type WishlistState = {
  productIds: number[];
  toggle: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
  isWishlisted: (productId: number) => boolean;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (productId) =>
        set((s) => ({
          productIds: s.productIds.includes(productId)
            ? s.productIds.filter((id) => id !== productId)
            : [...s.productIds, productId],
        })),
      remove: (productId) =>
        set((s) => ({ productIds: s.productIds.filter((id) => id !== productId) })),
      clear: () => set({ productIds: [] }),
      isWishlisted: (productId) => get().productIds.includes(productId),
    }),
    {
      name: "wishlist_v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ productIds: s.productIds }),
    }
  )
);

