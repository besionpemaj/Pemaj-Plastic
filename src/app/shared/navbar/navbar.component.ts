import { Component, OnInit, ElementRef } from '@angular/core';
import { Location, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { Router } from '@angular/router';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
    private toggleButton: any;
    private sidebarVisible: boolean;

    constructor(public location: Location, private element : ElementRef, private router: Router) {
        this.sidebarVisible = false;
    }

    ngOnInit() {
        const navbar: HTMLElement = this.element.nativeElement;
        this.toggleButton = navbar.getElementsByClassName('navbar-toggler')[0];
    }
    sidebarOpen() {
        const toggleButton = this.toggleButton;
        const html = document.getElementsByTagName('html')[0];
        setTimeout(function(){
            toggleButton.classList.add('toggled');
        }, 500);
        html.classList.add('nav-open');

        this.sidebarVisible = true;
    };
    sidebarClose() {
        const html = document.getElementsByTagName('html')[0];
        // console.log(html);
        this.toggleButton.classList.remove('toggled');
        this.sidebarVisible = false;
        html.classList.remove('nav-open');
    };
    sidebarToggle() {
        // const toggleButton = this.toggleButton;
        // const body = document.getElementsByTagName('body')[0];
        if (this.sidebarVisible === false) {
            this.sidebarOpen();
        } else {
            this.sidebarClose();
        }
    };
  
    isDocumentation() {
        var titlee = this.location.prepareExternalUrl(this.location.path());
        if( titlee === '/documentation' ) {
            return true;
        }
        else {
            return false;
        }
    }
    
    isProductsPage() {
        const currentPath = this.location.path();
        return currentPath.includes('/produktet');
    }

    closeMobileMenu() {
        if (this.sidebarVisible) {
            this.sidebarClose();
        }
    }
    
    navigateToSection(sectionId: string, event?: Event) {
        if (event) {
            event.preventDefault();
        }
        
        // Close mobile menu if open
        if (this.sidebarVisible) {
            this.sidebarClose();
        }
        
        // Check if we're on the products page
        const currentPath = this.location.path();
        if (currentPath.includes('/produktet')) {
            // Navigate to main page first, then scroll to section
            this.router.navigate(['/index']).then(() => {
                setTimeout(() => {
                    this.scrollToSection(sectionId);
                }, 100);
            });
        } else {
            // Already on main page, just scroll
            this.scrollToSection(sectionId);
        }
    }
    
    scrollToSection(sectionId: string) {
        const element = document.getElementById(sectionId);
        if (element) {
            const navbarHeight = 70; // Approximate navbar height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

            window.scrollTo({
                top: Math.max(0, offsetPosition), // Ensure we don't scroll to negative position
                behavior: 'smooth'
            });
        }
    }
}
