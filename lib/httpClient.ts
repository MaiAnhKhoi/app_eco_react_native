import { getApiBaseUrl } from "@/config/api";

async function request<T>(
  path: string,
  init?: RequestInit & { json?: any; token?: string | null }
): Promise<T> {
  const base = getApiBaseUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;

  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log("[http] GET", url);
  }

  const method = init?.method ?? "GET";
  const token = init?.token ?? null;
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(init?.headers as any),
  };

  let body: any = init?.body;
  if (init && "json" in init && init.json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(init.json);
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...init,
    method,
    headers,
    body,
  });

  if (!res.ok) {
    const body = await res.text();
    const err = new Error(`API ${res.status}: ${body || res.statusText}`);
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.warn("[http] Lỗi", url, err.message);
    }
    throw err;
  }

  const json = (await res.json()) as unknown;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log("[http] OK", path, Array.isArray(json) ? `(${json.length} mục)` : typeof json);
  }

  return json as T;
}

export const httpClient = {
  get: <T>(
    path: string,
    init?: Omit<RequestInit, "method" | "body"> & { token?: string | null }
  ) => request<T>(path, { ...init, method: "GET" }),
  post: <T>(path: string, json?: any, init?: Omit<RequestInit, "method" | "body"> & { token?: string | null }) =>
    request<T>(path, { ...init, method: "POST", json }),
  put: <T>(path: string, json?: any, init?: Omit<RequestInit, "method" | "body"> & { token?: string | null }) =>
    request<T>(path, { ...init, method: "PUT", json }),
  patch: <T>(path: string, json?: any, init?: Omit<RequestInit, "method" | "body"> & { token?: string | null }) =>
    request<T>(path, { ...init, method: "PATCH", json }),
  delete: <T>(path: string, init?: Omit<RequestInit, "method" | "body"> & { token?: string | null }) =>
    request<T>(path, { ...init, method: "DELETE" }),
};
