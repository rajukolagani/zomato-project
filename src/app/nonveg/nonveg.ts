import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart'; 

@Component({
  selector: 'app-nonveg',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './nonveg.html',
  styleUrl: './nonveg.css'
})
export class NonvegComponent {
  constructor(private cartService: CartService) {}

  addToCart(itemName: string) {
    this.cartService.addToCart(); 
    alert(itemName + ' added to cart! 🛒');
  }
}