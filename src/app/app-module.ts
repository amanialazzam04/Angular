import { ShoppingCart } from './shopping-cart/shopping-cart';
import { FormsModule } from '@angular/forms';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';
import { SpecialOffers } from './special-offers/special-offers';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    ProductList,
    Footer,
    Home,
    Categories,
    NotFound,
    AddProduct,
    SpecialOffers,
  ],

  imports: [BrowserModule, AppRoutingModule, FormsModule, ProductDetails, ShoppingCart],

  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],

  bootstrap: [App],
})
export class AppModule {}
