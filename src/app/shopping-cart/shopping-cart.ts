import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCart {

  @Input() productName: string = "";
  @Input() productPrice: number = 0;
  @Input() quantity: number = 0;

}