import {Injectable, inject, signal, computed} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Product, ProductFilter} from '../models/product.model';
import { catchError, finalize, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://fakestoreapi.com/products';

  searchTerm = signal<string>('');
  products = signal<Product[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string | null>(null);

  filter = signal<ProductFilter>({ search: '', description: ''});

  filteredProducts = computed(() => {
    const term = this.filter().search.toLowerCase();
    return this.products()
      .filter(
        (p: Product) =>
          p.description.toLowerCase().includes(term) || p.price.toString().toLowerCase().includes(term),
      )
  });

  constructor() {
    this.fetchProducts();
  }

  private fetchProducts(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.http.get<Product[]>(this.apiUrl)
      .pipe(
        tap((data) => this.products.set(data)),
        catchError(() => {
          this.error.set('Failed to load products. Please try again later.');
          return of([]);
        }),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe();
  }
}
