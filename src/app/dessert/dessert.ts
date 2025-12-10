import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart'; 

@Component({
  selector: 'app-dessert',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './dessert.html',
  styleUrl: './dessert.css'
})
export class DessertComponent {
  constructor(private cartService: CartService) {}

  addToCart(itemName: string) {
    this.cartService.addToCart(); 
    alert(itemName + ' added to cart! 🛒');
  }
}