import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi, type MockInstance } from 'vitest';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';
import { NotificationService } from './notification.service';

describe('CartService', () => {
  let service: CartService;
  let notificationMock: { show: MockInstance };
  const mockProduct: Product = { id: 1, title: 'Phone', price: 100 } as any;

  beforeEach(() => {
    notificationMock = {
      show: vi.fn()
    };

    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        CartService,
        { provide: NotificationService, useValue: notificationMock }
      ],
    });

    service = TestBed.inject(CartService);
  });

  it('should add a new item to the cart', () => {
    service.addToCart(mockProduct);
    expect(service.cartItems().length).toBe(1);
    expect(service.totalItems()).toBe(1);
    expect(notificationMock.show).toHaveBeenCalledWith('Item added to cart!', 'success');
  });

  it('should increment quantity if item already exists', () => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct);
    expect(service.cartItems().length).toBe(1);
    expect(service.cartItems()[0].quantity).toBe(2);
    expect(service.totalPrice()).toBe(200);
  });

  it('should remove items from the cart', () => {
    service.addToCart(mockProduct);
    service.removeFromCart(1);
    expect(service.cartItems().length).toBe(0);
    expect(notificationMock.show).toHaveBeenCalledWith('Item removed from cart', 'info');
  });

  it('should clear the cart', () => {
    service.addToCart(mockProduct);
    service.clearCart();
    expect(service.cartItems().length).toBe(0);
    expect(notificationMock.show).toHaveBeenCalledWith('Cart cleared', 'error');
  });

  it('should load cart from localStorage on init', () => {
    const savedData = [{ ...mockProduct, quantity: 3 }];
    localStorage.setItem('dvt_cart', JSON.stringify(savedData));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        CartService,
        { provide: NotificationService, useValue: notificationMock }
      ],
    });
    const newService = TestBed.inject(CartService);

    expect(newService.cartItems()).toEqual(savedData);
    expect(newService.totalItems()).toBe(3);
  });
});
