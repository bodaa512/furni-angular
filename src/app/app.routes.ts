import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { CartComponent } from './pages/cart/cart.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Furni - Modern Interior Studio' },
  { path: 'shop', component: ShopComponent, title: 'Furni - Shop Furniture' },
  { path: 'cart', component: CartComponent, title: 'Furni - Shopping Cart' },
  { path: 'about', component: AboutComponent, title: 'Furni - About Us' },
  { path: 'contact', component: ContactComponent, title: 'Furni - Contact Us' },
  { path: 'login', component: LoginComponent, title: 'Furni - Account Login' },
  { path: 'register', component: RegisterComponent, title: 'Furni - Register Account' },
  { path: '**', redirectTo: 'home' }
];
