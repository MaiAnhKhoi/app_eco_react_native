import "@/global.css";
import { useEffect, useRef } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/store/authStore";
import { navLockRun } from "@/utils/navLock";

export default function OrdersScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const redirectedRef = useRef(false);

  useEffect(() => {
    if (!user) {
      if (redirectedRef.current) return;
      redirectedRef.current = true;
      navLockRun(() => {
        router.push({
          pathname: "/auth/login",
          params: { next: "/(tabs)/orders" },
        } as any);
      });
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <View className="flex-1 items-center justify-center px-4">
        <Text className="text-center text-base font-semibold text-gray-900">
          Đơn hàng
        </Text>
        <Text className="mt-2 text-center text-sm text-gray-500">
          Danh sách đơn sẽ kết nối API sau.
        </Text>
      </View>
    </SafeAreaView>
  );
}
