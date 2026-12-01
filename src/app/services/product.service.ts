import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

    getProductCount(): Observable<{
  total: number;
  available: number;
}> {
  return of({
    total: this.products.length,
    available: this.products.filter(p => p.isAvailable).length
  });
}
    getProductsObservable(): Observable<Product[]> {
  return of(this.products);
}

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High performance laptop',
      price: 650,
      category: 'Electronics',
      image: 'images/laptop.jpg',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Mouse',
      description: 'Wireless mouse',
      price: 25,
      category: 'Accessories',
      image: 'images/mouse.jpg',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 45,
      category: 'Accessories',
      image: 'images/keyboard.jpg',
      isAvailable: true,
      discount: 5
    },
    {
      id: 4,
      name: 'Headphones',
      description: 'Wireless headphones',
      price: 80,
      category: 'Accessories',
      image: 'images/headphones.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Phone',
      description: 'Modern smartphone',
      price: 500,
      category: 'Electronics',
      image: 'images/phone.jpg',
      isAvailable: true,
      discount: 15
    },
    {
      id: 6,
      name: 'Monitor',
      description: 'Full HD monitor',
      price: 200,
      category: 'Electronics',
      image: 'images/monitor.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 7,
      name: 'Tablet',
      description: 'Portable tablet',
      price: 300,
      category: 'Electronics',
      image: 'images/tablet.jpg',
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Smart Watch',
      description: 'Digital smart watch',
      price: 120,
      category: 'Accessories',
      image: 'images/watch.jpg',
      isAvailable: false,
      discount: 0
    }
  ];
  getProducts(): Product[] {
  return this.products;
}

getProductById(id: number) {
  return this.products.find(p => p.id === id);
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