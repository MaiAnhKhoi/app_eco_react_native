import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { useAppColors } from "@/hooks/use-app-colors";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";

type TabKey = "index" | "orders" | "shop" | "wishlist" | "cart";

const TAB_META: Record<
  TabKey,
  { label: string; iconName: React.ComponentProps<typeof IconSymbol>["name"] }
> = {
  index: { label: "Trang chủ", iconName: "house.fill" },
  orders: { label: "Đơn hàng", iconName: "list.clipboard.fill" },
  shop: { label: "Cửa hàng", iconName: "bag.fill" },
  wishlist: { label: "Yêu thích", iconName: "heart" },
  cart: { label: "Giỏ hàng", iconName: "cart.fill" },
};

export default function Footer({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const colors = useAppColors();
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const cartCount = useCartStore((s) => s.guestCount());

  return (
    <View
      className="border-t border-black/10 bg-white"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      <View className="flex-row items-center justify-around px-2 pt-2">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const key = route.name as TabKey;
          const meta = TAB_META[key];
          if (!meta) return null;

          const { options } = descriptors[route.key];
          const badge =
            key === "wishlist"
              ? wishlistCount
              : key === "cart"
                ? cartCount
                : options.tabBarBadge;
          const color = isFocused ? colors.tint : colors.mutedText;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              onLongPress={onLongPress}
              className="flex-1 items-center justify-center py-2"
            >
              <View className="relative">
                <IconSymbol size={22} name={meta.iconName} color={color} />
                {typeof badge === "number" && badge > 0 ? (
                  <View className="absolute -right-2 -top-1 h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1">
                    <Text className="text-[10px] font-semibold text-white">
                      {badge}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text
                className="mt-1 text-[12px]"
                style={{ color, fontWeight: isFocused ? "600" : "400" }}
              >
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
