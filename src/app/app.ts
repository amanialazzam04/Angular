
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  storeName: string = "ElectroShop";
  storeDescription: string = "Your favorite electronics store";
  storeAddress: string = "Amman, Jordan";
  totalProducts: number = 12;
  isStoreOpen: boolean = true;
  currency: string = "USD";

  productName = signal("Laptop");

productDescription = signal("Dell Laptop, Core i7, 16GB RAM");

productPrice = signal(850);

productAvailability = signal(true);
cartProductName = signal("");

cartQuantity = signal(0);

cartProductPrice = signal(0);
showHeadphones(): void {
  this.productName.set("Wireless Headphones");
  this.productDescription.set("Bluetooth Headphones");
  this.productPrice.set(120);
  this.productAvailability.set(true);
}

showLaptop(): void {
  this.productName.set("Laptop");
  this.productDescription.set("Dell Laptop, Core i7, 16GB RAM");
  this.productPrice.set(850);
  this.productAvailability.set(true);
}

receiveCartData(data: { name: string; quantity: number }): void {

  this.cartProductName.set(data.name);

  this.cartQuantity.set(data.quantity);

  this.cartProductPrice.set(this.productPrice());

  

}

  productNames: string[] = [
    "Laptop",
    "Smartphone",
    "Headphones",
    "Smart Watch",
    "Keyboard"
  ];

  productPrices: number[] = [
    750,
    450,
    80,
    120,
    45
  ];

  featuredProduct = {
    name: "Laptop",
    price: 750,
    description: "High-performance laptop"
  };

  storeStatus: string = this.isStoreOpen
    ? "We Are Open"
    : "We Are Closed";

  discountPercentage: number = 10;

  finalPrice: number =
    this.featuredProduct.price -
    (this.featuredProduct.price * this.discountPercentage / 100);

  highestPrice: number = Math.max(...this.productPrices);
  lowestPrice: number = Math.min(...this.productPrices);
  totalProductsValue: number = 0;

  constructor() {

    this.totalProducts = this.productNames.length;

    for (let price of this.productPrices) {
      this.totalProductsValue += price;
    }

  }

}
