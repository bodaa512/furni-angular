import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'furni_cart_items';

  cartItems = signal<CartItem[]>(this.loadCart());

  // Computed properties
  totalItemsCount = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );

  subtotalPrice = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0)
  );

  shippingFee = computed(() => (this.subtotalPrice() > 100 || this.subtotalPrice() === 0 ? 0 : 15));

  totalPrice = computed(() => this.subtotalPrice() + this.shippingFee());

  // Toast notification signal
  lastAddedNotification = signal<{ show: boolean; message: string }>({ show: false, message: '' });

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveCart(): void {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this.cartItems()));
  }

  addToCart(product: Product, quantity: number = 1): void {
    const current = [...this.cartItems()];
    const index = current.findIndex(item => item.product.id === product.id);

    if (index > -1) {
      current[index].quantity += quantity;
    } else {
      current.push({ product, quantity });
    }

    this.cartItems.set(current);
    this.saveCart();
    this.showToast(`"${product.name}" added to your cart!`);
  }

  removeFromCart(productId: number): void {
    const updated = this.cartItems().filter(item => item.product.id !== productId);
    this.cartItems.set(updated);
    this.saveCart();
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const current = this.cartItems().map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.cartItems.set(current);
    this.saveCart();
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.saveCart();
  }

  private showToast(message: string): void {
    this.lastAddedNotification.set({ show: true, message });
    setTimeout(() => {
      this.lastAddedNotification.set({ show: false, message: '' });
    }, 3500);
  }
}
