import { Routes } from '@angular/router';
import { Login } from './login/login';
import {Signup} from './signup/signup';
import { Header } from './header/header';
import { Home } from './home/home';
import { Products } from './products/products';
import { Electronics } from './electronics/electronics';
import { Furniture } from './furniture/furniture';


export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path:'signup',
    component: Signup
  },
  {
    path: 'header',
    component: Header,
    children: [
      {
        path: 'home',
        component: Home
      },
     
      {
        path: 'electronics',
        component: Electronics
      },
     
      {
        path: 'products',
        component: Products
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
 
        path: 'furniture',
        component: Furniture
      
  },

];