import type { PageResponse } from "./productPage";

export interface ProductColor {
  label: string;
  value?: string | null; // ví dụ: bg-white
  img?: string | null;
  colorHex?: string | null;
  colorCssClass?: string | null;
  hex?: string | null; // fallback cho BE cũ
}

export interface Product {
  id: number;
  imgSrc: string;
  imgHover?: string | null;
  width?: number;
  height?: number;
  saleLabel?: string | null;
  title: string;
  price: number;
  oldPrice?: number | null;
  colors?: ProductColor[] | null;
  inStock?: boolean;
}

export type ProductPageResponse = PageResponse<Product>;

