import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { RouterLink } from '@angular/router';
import {ProductCardComponent} from '../../../shared/components/product-card/product-card';

@Component({
  selector: 'dvt-cart-view',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, ProductCardComponent],
  templateUrl: `cart-view.html`,
  styleUrls: ['./cart-view.scss']
})
export class CartViewComponent {
  cartService = inject(CartService);
}
