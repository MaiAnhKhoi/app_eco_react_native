import Feather from "@expo/vector-icons/Feather";
import React from "react";
import type { StyleProp, TextStyle } from "react-native";

import { useAppColors } from "@/hooks/use-app-colors";

/** Icon menu kiểu viền (Feather), đồng bộ màu với theme */
export type AppIconName =
  | "user"
  | "map-pin"
  | "heart"
  | "package"
  | "bell"
  | "star"
  | "book-open"
  | "info"
  | "phone"
  | "chevron-left"
  | "chevron-right"
  | "plus"
  | "edit-2"
  | "trash-2";

type Props = {
  name: AppIconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
};

export function AppIcon({ name, size = 22, color, style }: Props) {
  const colors = useAppColors();
  return (
    <Feather
      name={name}
      size={size}
      color={color ?? colors.icon}
      style={style}
    />
  );
}
