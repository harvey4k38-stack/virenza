export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  widths: string[];
  lengths: string[];
  features: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
}

export type View = 'home' | 'shop' | 'product';
