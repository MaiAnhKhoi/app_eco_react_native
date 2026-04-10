import "@/global.css";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <View className="flex-1 items-center justify-center">
        <Text className="text-base font-semibold text-gray-900">Giỏ hàng</Text>
      </View>
    </SafeAreaView>
  );
}

