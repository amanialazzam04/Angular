
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';
import { SpecialOffers } from './special-offers/special-offers';

const routes: Routes = [
  { path: 'add-product', component: AddProduct },
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'products', component: ProductList },
  { path: 'categories', component: Categories },
  { path: 'products/:id', component: ProductDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
