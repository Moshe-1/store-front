import { Component, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'dvt-product-list',
  standalone: true,
  imports: [ProductCardComponent, ProductCardComponent],
  templateUrl: `product-list.html`,
  styleUrls: ['./product-list.scss']
})
export class ProductListComponent {
  productService = inject(ProductService);
  cartService = inject(CartService);

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  updateSearch(event: Event) {
    const term = (event.target as HTMLInputElement).value;
    this.productService.filter.update((f) => ({ ...f, search: term }));
  }
}
