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

  featuredProducts: Product[] =
    this.productService.getProducts().slice(0, 3);

  totalProducts: number = 0;
  availableProducts: number = 0;

  ngOnInit(): void {

    this.productService.getProductCount()
      .subscribe(data => {
        this.totalProducts = data.total;
        this.availableProducts = data.available;
      });

  }

}