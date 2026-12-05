import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  productService = inject(ProductService);

  welcomeMessage = 'welcome to electroshop';

  products: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;

  ngOnInit(): void {

    this.productService.getProductsObservable()
      .subscribe(data => {
        this.products = data;
      });

    this.productService.getProductCount()
      .subscribe(data => {
        this.totalProducts = data.total;
        this.availableProducts = data.available;
        this.discountedProducts = data.discounted;
      });

  }

}