
import { Component, signal, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  @Input() productName: string = "";
  @Input() productDescription: string = "";
  @Input() productPrice: number = 0;
  @Input() isAvailable: boolean = false;

  @Output() addToCartEvent = new EventEmitter<{
    name: string;
    quantity: number;
  }>();

  quantity = signal(1);

  increaseQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(): void {
    this.addToCartEvent.emit({
      name: this.productName,
      quantity: this.quantity()
    });
  }

}
