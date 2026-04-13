import { Routes } from '@angular/router';
import { DetailsFood } from './components/details-food/details-food';
import { Home } from './components/home/home';
import { Cart } from './components/cart/cart';

export const routes: Routes = [
  { path: 'food/:id', component: DetailsFood },
  { path: 'cart', component: Cart },
  { path: '', component: Home }
];
