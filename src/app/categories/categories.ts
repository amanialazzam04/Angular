import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  categories = signal<string[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {

    setTimeout(() => {

      this.categories.set([
        "Electronics",
        "Accessories"
      ]);

      this.isLoading.set(false);

    }, 1000);

  }

}