import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { CartService, Product } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const product: Product = {
    id: 1,
    name: 'Laptop HP',
    price: 7500,
    image: 'https://placehold.co/200x150',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a product to the cart', async () => {
    service.addToCart(product);

    expect(await firstValueFrom(service.cart$)).toEqual([product]);
  });

  it('should not add the same product twice', async () => {
    service.addToCart(product);
    service.addToCart(product);

    expect(await firstValueFrom(service.cart$)).toEqual([product]);
  });

  it('should remove a product from the cart', async () => {
    service.addToCart(product);
    service.removeFromCart(product.id);

    expect(await firstValueFrom(service.cart$)).toEqual([]);
  });
});
