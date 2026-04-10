import React from "react";
import {
  ActivityIndicator,
  Text,
  View,
  type StyleProp,
  ViewStyle,
} from "react-native";

import { useAppColors } from "@/hooks/use-app-colors";

type Props = {
  /** Hiển thị overlay full màn hoặc block */
  visible: boolean;
  message?: string;
  fullscreen?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function LoadingSpinner({
  visible,
  message = "Đang tải…",
  fullscreen = true,
  style,
}: Props) {
  const colors = useAppColors();

  if (!visible) return null;

  const containerStyle: StyleProp<ViewStyle> = fullscreen
    ? {
        ...({
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          zIndex: 50,
        } as const),
        backgroundColor:
          colors.scheme === "light"
            ? "rgba(255,255,255,0.88)"
            : "rgba(21,23,24,0.88)",
        alignItems: "center",
        justifyContent: "center",
      }
    : {
        paddingVertical: 24,
        alignItems: "center",
        justifyContent: "center",
      };

  return (
    <View style={[containerStyle, style]} accessibilityLiveRegion="polite">
      <ActivityIndicator size="large" color={colors.tint} />
      {message ? (
        <Text
          className="mt-3 text-center text-sm"
          style={{ color: colors.mutedText }}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
}
