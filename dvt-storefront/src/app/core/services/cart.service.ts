import {Injectable, computed, signal, effect, inject} from '@angular/core';
import { CartItem, Product } from '../models/product.model';
import {NotificationService} from './notification.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private notification = inject(NotificationService);

  cartItems = signal<CartItem[]>([]);

  totalItems = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  constructor() {
    const savedCart = localStorage.getItem('dvt_cart');
    if (savedCart) {
      this.cartItems.set(JSON.parse(savedCart));
    }
    effect(() => {
      localStorage.setItem('dvt_cart', JSON.stringify(this.cartItems()));
    });
  }

  addToCart(product: Product): void {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      this.cartItems.set(
        currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      this.cartItems.set([...currentItems, { ...product, quantity: 1 }]);
    }
    this.notification.show(`Item added to cart!`, 'success');
  }

  removeFromCart(productId: number): void {
    this.cartItems.set(this.cartItems().filter((item) => item.id !== productId));
    this.notification.show('Item removed from cart', 'info');
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.notification.show('Cart cleared', 'error');
  }
}
