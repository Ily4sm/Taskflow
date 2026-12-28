import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {

  cart$: CartService['cart$'];

constructor(private cartService: CartService) {
  this.cart$ = this.cartService.cart$;
}

  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  cartTotal(cart: any[]): number {
    return cart.reduce((total, product) => total + product.price, 0);
  }
}