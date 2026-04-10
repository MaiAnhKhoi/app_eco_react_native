import { httpClient } from "@/lib/httpClient";
import type { ReviewResponse, Testimonial } from "@/types/review";

type ApiResponse<T> = {
  success?: boolean;
  message?: string;
  data: T;
};

/** GET /reviews/public/testimonials */
export async function getTestimonials(): Promise<Testimonial[]> {
  const res = await httpClient.get<ApiResponse<Testimonial[]>>(
    "/reviews/public/testimonials"
  );
  return Array.isArray(res?.data) ? res.data : [];
}

/** GET /reviews/product/{productId} */
export async function getProductReviews(productId: number): Promise<ReviewResponse[]> {
  const res = await httpClient.get<ApiResponse<ReviewResponse[]>>(
    `/reviews/product/${productId}`
  );
  return Array.isArray(res?.data) ? res.data : [];
}

