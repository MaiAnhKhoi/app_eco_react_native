import type { ProductColor } from "@/types/product";

const CSS_CLASS_TO_HEX: Record<string, string> = {
  "bg-white": "#FFFFFF",
  "bg-black": "#000000",
  "bg-light": "#F3F4F6",
  "bg-gray": "#9CA3AF",
  "bg-grey": "#9CA3AF",
  // BE mapper defaults (bootstrap-ish)
  "bg-primary": "#2563EB",
  "bg-secondary": "#9CA3AF",
  "bg-success": "#16A34A",
  "bg-danger": "#DC2626",
  "bg-warning": "#F59E0B",
  "bg-dark": "#111827",
  "bg-red": "#EF4444",
  "bg-blue": "#3B82F6",
  "bg-green": "#22C55E",
  "bg-yellow": "#EAB308",
  "bg-brown": "#8B5A2B",
  "bg-beige": "#F5F5DC",
  "bg-pink": "#EC4899",
  "bg-purple": "#A855F7",
};

export function resolveColorHex(color: ProductColor): string | null {
  const hex = color.colorHex ?? color.hex ?? null;
  if (hex && hex.trim()) {
    const v = hex.trim();
    return v.startsWith("#") ? v : `#${v}`;
  }

  const css = (color.colorCssClass ?? color.value ?? "").trim();
  if (!css) return null;
  return CSS_CLASS_TO_HEX[css] ?? null;
}

