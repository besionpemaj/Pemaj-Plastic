import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit, OnDestroy {
  
  categories = [
    { id: 1, name: 'Kategoria 1', image: 'assets/img/bg1.jpg' },
    { id: 2, name: 'Kategoria 2', image: 'assets/img/bg1.jpg' },
    { id: 3, name: 'Kategoria 3', image: 'assets/img/bg1.jpg' },
    { id: 4, name: 'Kategoria 4', image: 'assets/img/bg1.jpg' },
    { id: 5, name: 'Kategoria 5', image: 'assets/img/bg1.jpg' },
    { id: 6, name: 'Kategoria 6', image: 'assets/img/bg1.jpg' },
    { id: 7, name: 'Kategoria 7', image: 'assets/img/bg1.jpg' }
  ];

  constructor(private router: Router) { }

  ngOnInit() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.add('landing-page');
    var navbar = document.getElementsByTagName('nav')[0];
    // Remove transparent class to make navbar always visible (orange)
    navbar.classList.remove('navbar-transparent');
  }
  
  ngOnDestroy() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.remove('landing-page');
    // Navbar will be handled by other components
  }
  
  navigateToCategory(categoryId: number) {
    this.router.navigate(['/produktet', categoryId]);
  }
}
