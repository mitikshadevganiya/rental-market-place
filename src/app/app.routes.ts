import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'discover',
    loadComponent: () =>
      import('./discover/discover').then(m => m.Discover)
  },
  {
    path: 'category/electronics',
    loadComponent: () =>
      import('./electronics/electronics').then(m => m.Electronics)
  },
  {
    path: 'category/furniture',
    loadComponent: () =>
      import('./furniture/furniture').then(m => m.Furniture)
  },
  {
    path: 'category/fashion',
    loadComponent: () =>
      import('./fashion/fashion').then(m => m.Fashion)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./register/register').then(m => m.Register)
  }
];