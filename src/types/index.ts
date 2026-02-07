export type ProductCategory =
  | "signs"
  | "wall-art"
  | "home-decor"
  | "gifts"
  | "custom";

export type MaterialType =
  | "wood"
  | "acrylic"
  | "leather"
  | "paper"
  | "fabric"
  | "metal";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  material?: string;
  dimensions?: string;
  featured: boolean;
  inStock: boolean;
  placeholderGradient: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  materialType: MaterialType;
  priceUnit: string;
  basePrice: number | null;
  turnaroundDays: string;
  features: string[];
  placeholderGradient: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  totalItems: number;
  totalPrice: number;
}
