import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './data/home/home';
import { authGuard } from './guards/auth-guard';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { Cart } from './pages/cart/cart';
import { Others } from './pages/others/others';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [authGuard]
  },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
    {
    path: 'products',
    component: Products,
    canActivate: [authGuard]
  },
      {
    path: 'categories',
    component: Categories,
    canActivate: [authGuard]
  },
    {
    path: 'cart',
    component: Cart,
    canActivate: [authGuard]
  },
  {
    path: 'orders',
    component: Others,
    canActivate: [authGuard]
  }
];
