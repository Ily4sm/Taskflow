import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, Product } from '../../services/cart.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})
export class CatalogComponent {

  constructor(private cartService: CartService) {}

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop HP',
      price: 7500,
      image: 'https://placehold.co/200x150'
    },
    {
      id: 2,
      name: 'iPhone 15',
      price: 9000,
      image: 'https://placehold.co/200x150'
    },
    {
      id: 3,
      name: 'Samsung Galaxy',
      price: 6500,
      image: 'https://placehold.co/200x150'
    }
  ];

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}