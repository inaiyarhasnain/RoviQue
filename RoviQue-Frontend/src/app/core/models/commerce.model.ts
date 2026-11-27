export interface CategoryDto {
  id: number;
  name: string;
}

export interface SubCategoryDto {
  id: number;
  name: string;
  category?: CategoryDto;
}

export interface SizeDto {
  id: number;
  size: string;
  quantity: string;
}

export interface ImageDto {
  id?: number;
  url?: string;
}

export interface BrandDto {
  id: number;
  name: string;
  price: number;
  sizes?: SizeDto[];
  images?: ImageDto[];
}

export interface ProductDto {
  id: number;
  name: string;
  subCategory?: SubCategoryDto;
  brands?: BrandDto[];
}

export interface AddToCartRequest {
  productId: number;
  brandId: number;
  quantity: number;
  price: number;
}

export interface CartItem {
  id: number;
  productId: number;
  brandId: number;
  quantity: number;
  price: number;
}

export interface Cart {
  id: number;
  uuid: string;
  userId: string | null;
  items: CartItem[];
}

export interface PlaceOrderResponse {
  message: string;
  orderId: number;
  totalAmount: number;
}

export interface CheckoutSessionResponse {
  message: string;
  sessionId: string;
  checkoutUrl: string;
}
