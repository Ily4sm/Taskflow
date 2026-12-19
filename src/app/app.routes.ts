import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './components/about/about';
import { CatalogComponent } from './components/catalog/catalog';
import { CartComponent } from './components/cart/cart';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'catalog', component: CatalogComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];