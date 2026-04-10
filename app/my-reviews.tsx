import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import "@/global.css";

export default function MyReviewsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <View className="flex-row items-center border-b border-black/10 px-2 py-3">
        <Pressable onPress={() => router.back()} className="px-3 py-2">
          <Text className="text-base text-blue-600">‹ Trở lại</Text>
        </Pressable>
      </View>
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-lg font-semibold text-gray-900">
          Đánh giá của tôi
        </Text>
      </View>
    </SafeAreaView>
  );
}
