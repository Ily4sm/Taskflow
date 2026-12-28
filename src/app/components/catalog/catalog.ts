import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CartService, Product } from '../../services/cart.service';
import { ProductApiService } from '../../services/product-api.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(
    private cartService: CartService,
    private productApi: ProductApiService
  ) {}

  ngOnInit(): void {
    this.productApi.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.error = 'Impossible de charger les produits.';
        this.loading = false;
      },
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  trackById(_: number, product: Product): number {
    return product.id;
  }
}