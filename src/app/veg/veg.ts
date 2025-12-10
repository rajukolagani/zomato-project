import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart'; // <--- FIXED IMPORT

@Component({
  selector: 'app-veg',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './veg.html',
  styleUrl: './veg.css'
})
export class VegComponent {

  constructor(private cartService: CartService) {}

  addToCart(itemName: string) {
    this.cartService.addToCart(); 
    alert(itemName + ' added to cart! 🛒');
  }
}