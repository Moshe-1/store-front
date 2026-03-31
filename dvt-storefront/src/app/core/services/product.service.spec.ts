import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should initialize with loading state and fetch products', () => {
    const mockProducts = [{ id: 1, title: 'Test Product', price: 10 }] as any;

    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    expect(service.isLoading()).toBe(true);

    req.flush(mockProducts);

    expect(service.products()).toEqual(mockProducts);
    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('should handle errors correctly', () => {
    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.error(new ProgressEvent('error'));

    expect(service.isLoading()).toBe(false);
    expect(service.error()).toBe('Failed to load products. Please try again later.');
    expect(service.products()).toEqual([]);
  });

  it('should filter products by description using the filter signal', () => {
    const mockProducts = [
      { id: 1, description: 'Premium Coffee Maker', price: 99 },
      { id: 2, description: 'Basic Toaster', price: 25 }
    ] as any;

    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.flush(mockProducts);

    service.filter.set({ search: 'coffee', description: '' });

    expect(service.filteredProducts().length).toBe(1);
    expect(service.filteredProducts()[0].description).toBe('Premium Coffee Maker');
  });

  it('should filter products by price using the filter signal', () => {
    const mockProducts = [
      { id: 1, description: 'Item A', price: 500 },
      { id: 2, description: 'Item B', price: 150 }
    ] as any;

    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.flush(mockProducts);

    service.filter.set({ search: '500', description: '' });

    expect(service.filteredProducts().length).toBe(1);
    expect(service.filteredProducts()[0].price).toBe(500);
  });
});
