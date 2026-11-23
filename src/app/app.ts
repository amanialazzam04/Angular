
import { Component } from '@angular/core';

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



highestPrice: number = 0;
lowestPrice: number = 0;
totalProductsValue: number = 0;

constructor() {

  this.totalProducts = this.productNames.length;

  this.highestPrice = this.productPrices[0];
  this.lowestPrice = this.productPrices[0];

  for (let price of this.productPrices) {

    if (price > this.highestPrice) {
      this.highestPrice = price;
    }

    if (price < this.lowestPrice) {
      this.lowestPrice = price;
    }

    this.totalProductsValue += price;
  }
}


}

