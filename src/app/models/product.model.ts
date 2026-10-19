export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'chair' | 'sofa' | 'desk' | 'accessory';
  rating: number;
  description: string;
  featured?: boolean;
  stock?: number;
}
