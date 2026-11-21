import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<Product[]>([]);
  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product) {
    const cart = this.cartSubject.value;

    if (!cart.some(p => p.id === product.id)) {
      this.cartSubject.next([...cart, product]);
    }
  }

  removeFromCart(id: number) {
    this.cartSubject.next(
      this.cartSubject.value.filter(p => p.id !== id)
    );
  }
}