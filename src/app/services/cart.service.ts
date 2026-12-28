import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartSubject = new BehaviorSubject<Product[]>([]);

  readonly cart$ = this.cartSubject.asObservable();

  addToCart(product: Product): void {
    const cart = this.cartSubject.value;

    if (!cart.some((item) => item.id === product.id)) {
      this.cartSubject.next([...cart, product]);
    }
  }

  removeFromCart(id: number): void {
    this.cartSubject.next(
      this.cartSubject.value.filter((item) => item.id !== id)
    );
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }
}