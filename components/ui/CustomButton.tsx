import React from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  type StyleProp,
  ViewStyle,
} from "react-native";

import { useAppColors } from "@/hooks/use-app-colors";

type Variant = "primary" | "secondary";

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function CustomButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
}: Props) {
  const colors = useAppColors();
  const isPrimary = variant === "primary";

  const bg = isPrimary ? colors.tint : colors.surfaceMuted;
  const fg = isPrimary ? "#FFFFFF" : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        {
          backgroundColor: bg,
          paddingVertical: 16,
          paddingHorizontal: 24,
          borderRadius: 999,
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled || loading ? 0.55 : 1,
        },
        style,
      ]}
      className="active:opacity-90"
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Text style={{ color: fg, fontSize: 16, fontWeight: "600" }}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
