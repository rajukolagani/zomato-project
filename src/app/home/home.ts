import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  isLoggedIn: boolean = false;
  cartItemCount: number = 0;

  constructor(private router: Router, private cartService: CartService) {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn === 'true') {
      this.isLoggedIn = true;
    }

    this.cartService.currentCount.subscribe(count => {
      this.cartItemCount = count;
    });
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}