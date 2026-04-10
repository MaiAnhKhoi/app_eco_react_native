import React from "react";
import { Pressable, Text, View } from "react-native";

import { useAppColors } from "@/hooks/use-app-colors";

import { AppIcon } from "./AppIcon";

type Props = {
  label: string;
  icon: React.ComponentProps<typeof AppIcon>["name"];
  onPress: () => void;
  /** Viền dưới giữa các dòng */
  showDivider?: boolean;
};

export function MenuItem({
  label,
  icon,
  onPress,
  showDivider = true,
}: Props) {
  const colors = useAppColors();

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        className="flex-row items-center justify-between px-4 py-3 active:opacity-80"
      >
        <View className="flex-row items-center">
          <View style={{ marginRight: 12 }}>
            <AppIcon name={icon} size={22} />
          </View>
          <Text
            className="text-base"
            style={{ color: colors.text, fontWeight: "500" }}
          >
            {label}
          </Text>
        </View>
        <AppIcon name="chevron-right" size={18} color={colors.mutedText} />
      </Pressable>
      {showDivider ? (
        <View
          className="ml-4 mr-0"
          style={{
            height: 1,
            backgroundColor: colors.divider,
          }}
        />
      ) : null}
    </View>
  );
}
