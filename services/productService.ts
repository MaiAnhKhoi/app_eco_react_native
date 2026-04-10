import { httpClient } from "@/lib/httpClient";
import type { Product } from "@/types/product";
import type { ProductPageResponse } from "@/types/product";

const DEFAULT_LIMIT = 10;

export async function getBestSellers(limit: number = DEFAULT_LIMIT): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/best-sellers?limit=${limit}`);
}

export async function getBestDeals(limit: number = DEFAULT_LIMIT): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/best-deals?limit=${limit}`);
}

export async function getNewArrivals(limit: number = DEFAULT_LIMIT): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/new-arrivals?limit=${limit}`);
}

export async function getMostPopular(limit: number = DEFAULT_LIMIT): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/most-popular?limit=${limit}`);
}

export async function getTodaysPicks(limit: number = DEFAULT_LIMIT): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/todays-picks?limit=${limit}`);
}

export async function getFeaturedProducts(limit: number = 12): Promise<Product[]> {
  return httpClient.get<Product[]>(`/products/featured?limit=${limit}`);
}

export async function getProductDetail(productId: number): Promise<Product> {
  return httpClient.get<Product>(`/products/${productId}`);
}

export async function getProductsByCategorySlug(
  slug: string,
  limit: number = 20
): Promise<Product[]> {
  return httpClient.get<Product[]>(
    `/products/by-category?slug=${encodeURIComponent(slug)}&limit=${limit}`
  );
}

export async function getProductsByBrandId(
  brandId: number,
  page: number = 0,
  size: number = 16
): Promise<ProductPageResponse> {
  return httpClient.get<ProductPageResponse>(
    `/products/filter?page=${page}&size=${size}&brandIds=${encodeURIComponent(
      String(brandId)
    )}`
  );
}

export async function searchProducts(
  keyword: string,
  page: number = 0,
  size: number = 16,
  sortBy: string = "relevance"
): Promise<ProductPageResponse> {
  return httpClient.get<ProductPageResponse>(
    `/products/search?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}&sortBy=${encodeURIComponent(sortBy)}`
  );
}

