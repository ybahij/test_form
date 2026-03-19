import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  public items$ = this.itemsSubject.asObservable();

  private totalSubject = new BehaviorSubject<number>(0);
  public total$ = this.totalSubject.asObservable();

  constructor() { }

  addToCart(product: Product) {
    const items = this.itemsSubject.value;
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }
    this.itemsSubject.next([...items]);
    this.updateTotal();
  }

  removeFromCart(productId: number) {
    const items = this.itemsSubject.value.filter(i => i.product.id !== productId);
    this.itemsSubject.next(items);
    this.updateTotal();
  }

  clearCart() {
    this.itemsSubject.next([]);
    this.updateTotal();
  }

  private updateTotal() {
    const total = this.itemsSubject.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    this.totalSubject.next(total);
  }
}
