export interface Product {
  id: string;
  name: string;
  category: 'running' | 'volleyball' | 'football' | 'tennis';
  price: number; // in UZS (Uzbek Soum)
  description: string;
  features: string[];
  image: string;
  sizes: number[];
  colors: string[];
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  items: CartItem[];
  totalPrice: number;
  createdAt: string;
  status: 'Yangi' | 'Yetkazilmoqda' | 'Yetkazildi';
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
