import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High performance laptop for work and study',
      price: 650,
      category: 'Laptops',
      image: 'images/laptop.jpg',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 2,
      name: 'Mouse',
      description: 'Wireless mouse with comfortable design',
      price: 25,
      category: 'Accessories',
      image: 'images/mouse.jpg',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Keyboard',
      description: 'Mechanical keyboard with high quality keys',
      price: 45,
      category: 'Accessories',
      image: 'images/keyboard.jpg',
      isAvailable: true,
      discount: 0.05
    },
    {
      id: 4,
      name: 'Headphones',
      description: 'Wireless headphones with clear sound',
      price: 80,
      category: 'Accessories',
      image: 'images/headphones.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Phone',
      description: 'Modern smartphone with excellent camera',
      price: 500,
      category: 'Smartphones',
      image: 'images/phone.jpg',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 6,
      name: 'Monitor',
      description: 'Full HD monitor for gaming',
      price: 200,
      category: 'Gaming',
      image: 'images/monitor.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 7,
      name: 'Tablet',
      description: 'Portable tablet for everyday use',
      price: 300,
      category: 'Electronics',
      image: 'images/tablet.jpg',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 8,
      name: 'Smart Watch',
      description: 'Digital smart watch with fitness tracking',
      price: 120,
      category: 'Accessories',
      image: 'images/watch.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 9,
      name: 'Gaming Laptop',
      description: 'Powerful gaming laptop with advanced graphics',
      price: 1000,
      category: 'Laptops',
      image: 'images/gaming-laptop.jpg',
      isAvailable: true,
      discount: 0.20
    },
    {
      id: 10,
      name: 'Gaming Controller',
      description: 'Wireless controller for gaming consoles',
      price: 60,
      category: 'Gaming',
      image: 'images/controller.jpg',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 11,
      name: 'Coffee Machine',
      description: 'Automatic coffee machine for home use',
      price: 150,
      category: 'Home Appliances',
      image: 'images/coffee-machine.jpg',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 12,
      name: 'Air Fryer',
      description: 'Digital air fryer for healthy cooking',
      price: 110,
      category: 'Home Appliances',
      image: 'images/air-fryer.jpg',
      isAvailable: true,
      discount: 0.25
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }

  getProductCount(): Observable<{
    total: number;
    available: number;
    discounted: number;
  }> {
    return of({
      total: this.products.length,
      available: this.products.filter(p => p.isAvailable).length,
      discounted: this.products.filter(p => p.discount > 0).length
    });
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  getDiscountedProducts(): Product[] {
    return this.products.filter(p => p.discount > 0);
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount);
  }

  addProduct(product: Product) {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product) {
    const index = this.products.findIndex(p => p.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

}