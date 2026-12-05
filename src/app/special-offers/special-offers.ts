import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers implements OnInit {

  productService = inject(ProductService);

  offers: Product[] = [];

  ngOnInit(): void {

    this.offers =
      this.productService.getDiscountedProducts();

  }

  getFinalPrice(product: Product): number {

    return this.productService.getFinalPrice(product);

  }

}