import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { authApi, type User } from "@/services/authApi";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { wishlistApi } from "@/services/wishlistApi";
import { cartApi } from "@/services/cartApi";

type AuthState = {
  accessToken: string | null;
  user: User | null;
  bootstrapping: boolean;
  loginLoading: boolean;
  error: string | null;

  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string; emailNotVerified?: boolean }>;
  register: (payload: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    passwordConfirm: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      bootstrapping: true,
      loginLoading: false,
      error: null,

      bootstrap: async () => {
        try {
          set({ bootstrapping: true, error: null });
          const token = get().accessToken;
          if (!token) {
            set({ user: null });
            return;
          }
          const res = await authApi.me(token);
          if (!res.success) {
            set({ accessToken: null, user: null, error: res.message || "Phiên đăng nhập không hợp lệ" });
            return;
          }
          set({ user: res.data });
        } catch (e: any) {
          set({ accessToken: null, user: null, error: e?.message || "Không thể kiểm tra đăng nhập" });
        } finally {
          set({ bootstrapping: false });
        }
      },

      login: async (email, password) => {
        set({ loginLoading: true, error: null });
        try {
          const res = await authApi.login({ email, password });
          if (!res.success) {
            set({ error: res.message || "Đăng nhập thất bại" });
            return { ok: false, message: res.message };
          }
          const token = res.data.accessToken;
          const user = res.data.user;
          set({ accessToken: token, user });

          // Merge local guest data (wishlist/cart) into server
          try {
            const localWish = useWishlistStore.getState().productIds;
            if (localWish.length) {
              await Promise.allSettled(localWish.map((id) => wishlistApi.addToWishlist(token, id)));
              useWishlistStore.getState().clear();
            }
          } catch {
            // ignore
          }
          try {
            const guestItems = useCartStore.getState().guestItems;
            if (guestItems.length) {
              for (const it of guestItems) {
                await Promise.allSettled([
                  cartApi.addToCart(token, {
                    productId: it.productId,
                    quantity: it.quantity,
                    variantId: it.variantId ?? null,
                    color: it.color ?? null,
                  }),
                ]);
              }
              useCartStore.getState().clearGuestCart();
            }
          } catch {
            // ignore
          }

          return { ok: true };
        } catch (e: any) {
          const message =
            e?.message || "Email hoặc mật khẩu không đúng!";
          const emailNotVerified =
            typeof message === "string" &&
            (message.toLowerCase().includes("verify") ||
              message.toLowerCase().includes("xác thực") ||
              message.toLowerCase().includes("pending"));
          set({ error: message });
          return { ok: false, message, emailNotVerified };
        } finally {
          set({ loginLoading: false });
        }
      },

      register: async (payload) => {
        set({ error: null });
        try {
          const res = await authApi.register(payload);
          if (!res.success) {
            set({ error: res.message || "Đăng ký thất bại" });
            return { ok: false, message: res.message };
          }
          return { ok: true, message: res.message };
        } catch (e: any) {
          const message = e?.message || "Có lỗi xảy ra, vui lòng thử lại!";
          set({ error: message });
          return { ok: false, message };
        }
      },

      logout: async () => {
        set({ accessToken: null, user: null, error: null });
      },
    }),
    {
      name: "auth_v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ accessToken: s.accessToken, user: s.user }),
    }
  )
);

