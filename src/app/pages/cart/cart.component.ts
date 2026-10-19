import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  public cartService = inject(CartService);
  public authService = inject(AuthService);

  couponCode = '';
  couponDiscount = signal<number>(0);
  couponError = '';
  couponSuccess = '';

  // Checkout modal
  showCheckoutModal = false;
  orderCompleted = false;
  orderId = '';

  checkoutForm = {
    fullName: this.authService.currentUser()?.name || '',
    email: this.authService.currentUser()?.email || '',
    phone: this.authService.currentUser()?.phone || '',
    address: '123 Nile Corniche, Maadi',
    city: 'Cairo',
    paymentMethod: 'cod'
  };

  // Grand Total after discount
  finalTotal = computed(() => {
    const base = this.cartService.totalPrice();
    const discount = base * (this.couponDiscount() / 100);
    return Math.max(0, base - discount);
  });

  applyCoupon(): void {
    const code = this.couponCode.trim().toUpperCase();
    if (code === 'FURNI20' || code === 'DISCOUNT20') {
      this.couponDiscount.set(20);
      this.couponSuccess = 'Coupon applied successfully! 20% discount added.';
      this.couponError = '';
    } else if (code === 'WELCOME10') {
      this.couponDiscount.set(10);
      this.couponSuccess = 'Welcome coupon applied! 10% discount added.';
      this.couponError = '';
    } else {
      this.couponError = 'Invalid coupon code. Try "FURNI20"';
      this.couponSuccess = '';
      this.couponDiscount.set(0);
    }
  }

  openCheckout(): void {
    this.showCheckoutModal = true;
    this.orderCompleted = false;
  }

  closeCheckout(): void {
    this.showCheckoutModal = false;
  }

  confirmOrder(): void {
    this.orderId = 'FUR-' + Math.floor(100000 + Math.random() * 900000);
    this.orderCompleted = true;
    this.cartService.clearCart();
  }
}
