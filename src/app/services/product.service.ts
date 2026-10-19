import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products = signal<Product[]>([
    {
      id: 1,
      name: 'Nordic Chair',
      price: 50.00,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&auto=format&fit=crop',
      category: 'chair',
      rating: 4.8,
      description: 'Crafted with premium birch wood and ergonomic foam cushioning for superior comfort and timeless Scandinavian aesthetic.',
      featured: true,
      stock: 15
    },
    {
      id: 2,
      name: 'Kruzo Aero Chair',
      price: 78.00,
      image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=500&auto=format&fit=crop',
      category: 'chair',
      rating: 4.9,
      description: 'Modern aerodynamic lounge chair with smooth matte finish and ultra-durable steel reinforced legs.',
      featured: true,
      stock: 8
    },
    {
      id: 3,
      name: 'Ergonomic Executive Chair',
      price: 43.00,
      image: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=500&auto=format&fit=crop',
      category: 'chair',
      rating: 4.7,
      description: 'Engineered for healthy posture during extended work sessions with adjustable lumbar support and breathable mesh.',
      featured: true,
      stock: 22
    },
    {
      id: 4,
      name: 'Minimalist Wooden Lounge',
      price: 95.00,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500',
      category: 'chair',
      rating: 4.6,
      description: 'Sleek curved wood design perfect for modern living rooms and cozy reading corners.',
      featured: false,
      stock: 12
    },
    {
      id: 5,
      name: 'Scandi Modern Sofa',
      price: 280.00,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&auto=format&fit=crop',
      category: 'sofa',
      rating: 5.0,
      description: 'Three-seater luxury sofa upholstered in stain-resistant linen with plush deep seating cushions.',
      featured: true,
      stock: 5
    },
    {
      id: 6,
      name: 'Walnut Coffee Table',
      price: 120.00,
      image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500',
      category: 'desk',
      rating: 4.8,
      description: 'Solid natural walnut center table with rounded edges and dual storage lower shelf.',
      featured: false,
      stock: 10
    },
    {
      id: 7,
      name: 'Velvet Accent Armchair',
      price: 89.00,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
      category: 'chair',
      rating: 4.9,
      description: 'Luxurious emerald velvet armchair with brushed brass legs and plush high-resilience foam.',
      featured: false,
      stock: 14
    },
    {
      id: 8,
      name: 'Studio Work Desk',
      price: 165.00,
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500',
      category: 'desk',
      rating: 4.7,
      description: 'Spacious workspace with integrated cable management and smooth scratch-resistant oak veneer.',
      featured: false,
      stock: 7
    }
  ]);

  getProducts() {
    return this.products.asReadonly();
  }

  getFeaturedProducts() {
    return this.products().filter(p => p.featured);
  }

  getProductById(id: number): Product | undefined {
    return this.products().find(p => p.id === id);
  }
}
