import {
  Component,
  signal,
  Input,
  Output,
  EventEmitter,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  productService = inject(ProductService);

  @Input() productName: string = "";
  @Input() productDescription: string = "";
  @Input() productPrice: number = 0;
  @Input() isAvailable: boolean = false;

  @Output() addToCartEvent = new EventEmitter<{
    name: string;
    quantity: number;
  }>();

  productId: number = 0;
  productImage: string = "";
  productCategory: string = "";
  productDiscount: number = 0;
  productFound: boolean = true;

  quantity = signal(1);

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      if (id === null) {
        return;
      }

      this.productId = Number(id);

      const product = this.productService.getProductById(
        this.productId
      );

      this.productFound = !!product;

      if (product) {
        this.productName = product.name;
        this.productDescription = product.description;
        this.productPrice = product.price;
        this.productImage = product.image;
        this.productCategory = product.category;
        this.productDiscount = product.discount;
        this.isAvailable = product.isAvailable;
        this.quantity.set(1);
      }

    });

  }

  getFinalPrice(): number {
    return this.productPrice -
      (this.productPrice * this.productDiscount);
  }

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