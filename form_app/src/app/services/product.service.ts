import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  rating: number;
}

export interface ProductSummary {
  totalProducts: number;
  outOfStock: number;
  lowStock: number;
  categories: {
      [key: string]: number;
  };
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Bridge City Original Blend', description: 'Our signature house blend. We taste mulberry, dark chocolate and adventur. 12oz / 340g Whole Bean.', price: 18.00, category: 'Coffee Beans', stock: 150, imageUrl: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=800&q=80', rating: 4.8 },
  { id: 2, name: 'Fell & Fair Dark Roast', description: 'A collaborative blend sourced from Bridge City Coffee Roasters. 1lb Ground Coffee.', price: 19.50, category: 'Coffee Beans', stock: 85, imageUrl: 'https://images.unsplash.com/photo-1587049352847-4d4b12b14185?auto=format&fit=crop&w=800&q=80', rating: 4.9 },
  { id: 3, name: 'Ethiopian Yirgacheffe Light Roast', description: 'Bright acidity with floral and citrus notes. Single origin. 12oz Whole Bean.', price: 22.00, category: 'Coffee Beans', stock: 45, imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80', rating: 4.7 },
  { id: 4, name: 'Colombian Supremo Medium', description: 'Smooth, chocolatey finish with hints of toasted nut. 12oz Ground Coffee.', price: 16.50, category: 'Coffee Beans', stock: 24, imageUrl: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=800&q=80', rating: 4.8 },
  { id: 5, name: 'Decaf House Blend Bags', description: 'Swiss water process decaf with sweet caramel notes. Box of 15 single-serve steep bags.', price: 17.00, category: 'Sachets', stock: 30, imageUrl: 'https://images.unsplash.com/photo-1563208226-802d334e6e61?auto=format&fit=crop&w=800&q=80', rating: 4.9 },
  { id: 6, name: 'Cold Brew Filter Packs', description: 'Pre-measured coarse ground bags perfect for making a pitcher of cold brew (5-pack).', price: 19.50, category: 'Sachets', stock: 60, imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80', rating: 4.6 }
];

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api/products';
  
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  private summarySubject = new BehaviorSubject<ProductSummary | null>(null);
  public summary$ = this.summarySubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      catchError(() => of(MOCK_PRODUCTS)),
      tap(products => this.productsSubject.next(products))
    );
  }

  fetchSummary(): Observable<ProductSummary> {
    const defaultSummary: ProductSummary = {
      totalProducts: MOCK_PRODUCTS.length,
      outOfStock: 0,
      lowStock: 2,
      categories: { 'Coffee Beans': 4, 'Sachets': 2 }
    };

    return this.http.get<ProductSummary>(`${this.apiUrl}/summary`).pipe(
      catchError(() => of(defaultSummary)),
      tap(summary => this.summarySubject.next(summary))
    );
  }

  startPolling(intervalMs: number = 5000) {
    this.refreshData();
    // Do not poll when using mock data just to avoid loop
  }

  addProduct(product: Partial<Product>): Observable<Product> {
    const newProduct = { ...product, id: Math.floor(Math.random() * 1000) } as Product;
    // Mock local store add
    MOCK_PRODUCTS.push(newProduct);
    this.refreshData();
    return of(newProduct);
  }

  deleteProduct(id: number): Observable<void> {
    const index = MOCK_PRODUCTS.findIndex(p => p.id === id);
    if (index > -1) MOCK_PRODUCTS.splice(index, 1);
    this.refreshData();
    return of(void 0);
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    const updated = { ...MOCK_PRODUCTS.find(p => p.id === id), ...product } as Product;
    this.refreshData();
    return of(updated);
  }

  private refreshData() {
    this.fetchProducts().subscribe({ error: () => {} });
    this.fetchSummary().subscribe({ error: () => {} });
  }
}
