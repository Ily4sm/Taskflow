import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { CatalogComponent } from './catalog/catalog';
import { CartComponent } from './cart/cart';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'catalog', component: CatalogComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];