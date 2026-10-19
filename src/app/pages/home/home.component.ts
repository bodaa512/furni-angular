import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private productService = inject(ProductService);
  public cartService = inject(CartService);

  featuredProducts = this.productService.getFeaturedProducts();

  features = [
    {
      icon: 'fa-solid fa-truck-fast',
      title: 'Fast & Free Shipping',
      description: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.'
    },
    {
      icon: 'fa-solid fa-bag-shopping',
      title: 'Easy to Shop',
      description: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.'
    },
    {
      icon: 'fa-solid fa-headset',
      title: '24/7 Support',
      description: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.'
    },
    {
      icon: 'fa-solid fa-rotate-left',
      title: 'Hassle Free Returns',
      description: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.'
    }
  ];

  popularProducts = [
    {
      title: 'Nordic Chair',
      price: 50.00,
      description: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio.',
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&auto=format&fit=crop'
    },
    {
      title: 'Kruzo Aero Chair',
      price: 78.00,
      description: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio.',
      image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=500&auto=format&fit=crop'
    },
    {
      title: 'Ergonomic Chair',
      price: 43.00,
      description: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio.',
      image: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=500&auto=format&fit=crop'
    }
  ];

  blogs = [
    {
      title: 'First Time Home Owner Ideas',
      author: 'Kristin Watson',
      date: 'Dec 19, 2021',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&auto=format&fit=crop'
    },
    {
      title: 'How To Keep Your Furniture Clean',
      author: 'Robert Fox',
      date: 'Dec 15, 2021',
      image: 'https://images.unsplash.com/photo-1558882224-dda166733046?w=500&auto=format&fit=crop'
    },
    {
      title: 'Small Space Furniture Apartment Ideas',
      author: 'Kristin Watson',
      date: 'Dec 12, 2021',
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=500&auto=format&fit=crop'
    }
  ];

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
