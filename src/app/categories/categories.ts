import { Component, OnInit, signal, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  productService = inject(ProductService);

  categories = signal<string[]>([]);

  selectedCategory = signal('All Products');

  products = signal<Product[]>([]);

  isLoading = signal(true);

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {

    this.categories.set(
      this.productService.getCategories()
    );

    this.products.set(
      this.productService.getProducts()
    );

    this.isLoading.set(false);
  }

  selectCategory(category: string): void {

    this.selectedCategory.set(category);

    if (category === 'All Products') {

      this.products.set(
        this.productService.getProducts()
      );

    } else {

      this.products.set(
        this.productService.getProductsByCategory(category)
      );

    }
  }

  getCategoryCount(category: string): number {

    return this.productService
      .getProductsByCategory(category).length;

  }

}