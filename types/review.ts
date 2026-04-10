export interface ReviewResponse {
  id: number;
  productId: number;
  rating: number;
  comment: string;
  createdAt?: string | null;
  userName?: string | null;
  images?: string[] | null;
}

export interface Testimonial {
  name: string;
  review: string;
  product?: string | null;
  image?: string | null;
  delay?: string | null;
}

