// wishlist.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent {
  wishlist = [
    {
      name: 'Laptop ASUS',
      description: 'Performanță excelentă pentru lucru și gaming.',
      image: 'assets/laptop.jpg',
      price: 4500
    },
    {
      name: 'Căști wireless',
      description: 'Sunet clar și autonomie mare.',
      image: 'assets/headphones.jpg',
      price: 350
    }
  ];

  addToCart(item: any): void {
    console.log(`Adăugat în coș: ${item.name}`);
    // Poți integra cu un serviciu de coș de cumpărături aici
  }

  removeFromWishlist(item: any): void {
    this.wishlist = this.wishlist.filter(i => i !== item);
    console.log(`Eliminat din wishlist: ${item.name}`);
  }
}
