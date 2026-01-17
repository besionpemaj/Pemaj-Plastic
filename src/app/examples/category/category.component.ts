import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit, OnDestroy, AfterViewInit {
  categoryId: number = 0;
  categoryName: string = '';
  products: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    // Get category ID from route
    this.route.params.subscribe(params => {
      this.categoryId = +params['id'];
      this.categoryName = `Kategoria ${this.categoryId}`;
      this.generateProducts();
    });

    var body = document.getElementsByTagName('body')[0];
    body.classList.add('landing-page');
  }
  
  ngAfterViewInit() {
    // Ensure navbar is not transparent immediately after view init
    setTimeout(() => {
      const navbar = document.getElementsByTagName('nav')[0];
      if (navbar) {
        navbar.classList.remove('navbar-transparent');
      }
    }, 0);
    
    // Also remove it after a short delay to override any scroll listeners
    setTimeout(() => {
      const navbar = document.getElementsByTagName('nav')[0];
      if (navbar) {
        navbar.classList.remove('navbar-transparent');
      }
    }, 100);
  }
  
  ngOnDestroy() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.remove('landing-page');
  }

  generateProducts() {
    // Generate 30 products for this category
    this.products = [];
    for (let i = 1; i <= 30; i++) {
      this.products.push({
        id: i,
        name: `Prod ${i}`,
        image: 'assets/img/bg1.jpg' // Using same placeholder image for all products
      });
    }
  }

  navigateToProduct(productId: number) {
    // TODO: Navigate to product detail page when created
    console.log('Navigate to product:', productId, 'in category:', this.categoryId);
  }
}
