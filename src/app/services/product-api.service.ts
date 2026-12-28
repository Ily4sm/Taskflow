import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Product } from './cart.service';

interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://fakestoreapi.com/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<FakeStoreProduct[]>(this.apiUrl).pipe(
      map((products) =>
        products.map((product) => ({
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.image,
        }))
      )
    );
  }
}
