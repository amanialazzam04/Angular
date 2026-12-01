import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  productService = inject(ProductService);

  products: Product[] = [];

  selectedCategory: string = "All Products";
  orderStatus: string = "Pending";

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProductsObservable()
      .subscribe(data => {
        this.products = data;
      });
  }

  changeStatus(status: string): void {
    this.orderStatus = status;
  }

  buyProduct(name: string): void {
    alert("You selected " + name);
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }

}