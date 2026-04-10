import { getApiBaseUrl } from "@/config/api";

export function resolveAssetUrl(input: string | null | undefined): string | null {
  if (!input) return null;
  const raw = String(input).trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;

  const apiBase = getApiBaseUrl();
  const origin = apiBase.replace(/\/api\/?$/i, "");
  if (raw.startsWith("/")) return `${origin}${raw}`;
  return `${origin}/${raw}`;
}

