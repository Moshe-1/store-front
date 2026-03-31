import { Component, input, output } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'dvt-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl:'product-card.html',
  styleUrls: ['./product-card.scss']
})
export class ProductCardComponent {
  product = input.required<Product>();
  isCartItem = input<boolean>(false);
  addToCart = output<Product>();
  removeFromCart = output<number>();
}
