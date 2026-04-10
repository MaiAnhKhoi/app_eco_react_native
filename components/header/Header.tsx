import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  title?: string;
  onPressLeft?: () => void;
  onPressSearch?: () => void;
  onPressMessage?: () => void;
  onPressNotifications?: () => void;
  messageBadgeCount?: number;
  leftIcon?: "menu" | "arrow-left";
};

export default function Header({
  title = "UTE_SHOP",
  onPressLeft,
  onPressSearch,
  onPressMessage,
  onPressNotifications,
  messageBadgeCount = 0,
  leftIcon = "menu",
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b border-black/10 bg-white/95"
      style={{ paddingTop: insets.top }}
    >
      <View className="h-14 flex-row items-center justify-between px-4">
        <Pressable
          onPress={onPressLeft}
          hitSlop={10}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          accessibilityRole="button"
          accessibilityLabel="Mở menu"
        >
          <AntDesign name={leftIcon} size={22} color="#111827" />
        </Pressable>

        <View className="flex-1 px-2">
          <Text
            numberOfLines={1}
            className="text-left text-xl font-bold text-gray-900"
          >
            {title}
          </Text>
        </View>

        <View className="flex-row items-center">
          <Pressable
            onPress={onPressSearch}
            hitSlop={10}
            className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
            accessibilityRole="button"
            accessibilityLabel="Tìm kiếm"
          >
            <Feather name="search" size={24} color="black" />
          </Pressable>
          {onPressMessage ? (
            <Pressable
              onPress={onPressMessage}
              hitSlop={10}
              className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
              accessibilityRole="button"
              accessibilityLabel="Tin nhắn"
            >
              <View className="relative">
                <AntDesign name="message" size={20} color="#111827" />
                {messageBadgeCount > 0 ? (
                  <View
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -10,
                      minWidth: 18,
                      height: 18,
                      paddingHorizontal: 5,
                      borderRadius: 999,
                      backgroundColor: "#DC2626",
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: 2,
                      borderColor: "#fff",
                    }}
                  >
                    <Text style={{ color: "#fff", fontSize: 11, fontWeight: "700" }}>
                      {messageBadgeCount > 9 ? "9+" : String(messageBadgeCount)}
                    </Text>
                  </View>
                ) : null}
              </View>
            </Pressable>
          ) : null}
          <Pressable
            onPress={onPressNotifications}
            hitSlop={10}
            className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
            accessibilityRole="button"
            accessibilityLabel="Thông báo"
          >
            <Ionicons name="notifications-outline" size={24} color="black" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
