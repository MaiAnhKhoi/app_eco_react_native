import "@/global.css";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProductCardTile } from "@/components/product/ProductCardTile";
import { useWishlistStore } from "@/store/wishlistStore";
import { useWishlistProductsQuery } from "@/queries/wishlistQueries";

export default function WishlistScreen() {
  const productIds = useWishlistStore((s) => s.productIds);
  const productsQ = useWishlistProductsQuery(productIds);
  const items = productsQ.data ?? [];
  const loading = productsQ.isPending;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <Text className="mb-3 text-[18px] font-semibold text-gray-900">
          Yêu thích
        </Text>

        {productIds.length === 0 ? (
          <View className="mt-10 items-center">
            <Text className="text-[13px] text-gray-600">
              Chưa có sản phẩm nào trong danh sách yêu thích.
            </Text>
          </View>
        ) : loading ? (
          <Text className="text-[13px] text-gray-600">Đang tải...</Text>
        ) : (
          <View className="flex-row flex-wrap justify-between">
            {items.map((p) => (
              <View key={p.id} className="mb-3">
                <ProductCardTile product={p} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

