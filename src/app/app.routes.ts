import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';
import { SignupComponent } from './signup/signup';
import { VegComponent } from './veg/veg';
import { NonvegComponent } from './nonveg/nonveg';
import { DessertComponent } from './dessert/dessert'; 

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'veg', component: VegComponent },
  { path: 'nonveg', component: NonvegComponent },
  { path: 'dessert', component: DessertComponent }
];