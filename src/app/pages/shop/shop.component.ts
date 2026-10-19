import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent {
  private productService = inject(ProductService);
  public cartService = inject(CartService);

  allProducts = this.productService.getProducts();

  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');
  sortBy = signal<string>('default');

  // Filtered Products computation
  filteredProducts = computed(() => {
    let list = this.allProducts();

    // Category filter
    if (this.selectedCategory() !== 'all') {
      list = list.filter(p => p.category === this.selectedCategory());
    }

    // Search query filter
    if (this.searchQuery().trim()) {
      const q = this.searchQuery().toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (this.sortBy() === 'price-low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (this.sortBy() === 'price-high') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (this.sortBy() === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  });

  // Modal preview
  selectedProduct: Product | null = null;
  modalQuantity = 1;

  setCategory(cat: string): void {
    this.selectedCategory.set(cat);
  }

  onAddToCart(product: Product, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.cartService.addToCart(product, 1);
  }

  openProductModal(product: Product): void {
    this.selectedProduct = product;
    this.modalQuantity = 1;
  }

  closeModal(): void {
    this.selectedProduct = null;
  }

  addModalToCart(): void {
    if (this.selectedProduct) {
      this.cartService.addToCart(this.selectedProduct, this.modalQuantity);
      this.closeModal();
    }
  }
}
