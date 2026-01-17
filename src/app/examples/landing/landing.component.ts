import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({
        height: '0px',
        opacity: 0,
        overflow: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        opacity: 1,
        overflow: 'visible'
      })),
      transition('collapsed <=> expanded', [
        animate('0.4s ease-in-out')
      ])
    ])
  ]
})
export class LandingComponent implements OnInit {
  data : Date = new Date();
  expandedIndex: number | null = null;
  expandedWhyUsIndex: number | null = null;
  currentCategoryIndex: number = 0;
  translateX: number = 0;
  cardWidth: number = 320; // Card width + margin
  visibleCards: number = 3; // Number of cards visible at once
  isTransitioning: boolean = true;
  private resizeHandler = () => this.updateTranslateX();
  private wheelTimeout: any = null;
  private jumpTimeout: any = null;
  private actualIndex: number = 7; // Start at the first set of original cards (index 7 after duplicates)
  private scrollDelta: number = 0; // Accumulate scroll delta for smoother scrolling
  private touchStartX: number = 0;
  private touchStartY: number = 0;
  private isScrolling: boolean = false;
  private pendingJump: 'forward' | 'backward' | null = null;
  
  categories = [
    { id: 1, name: 'Kategoria 1', image: 'assets/img/bg1.jpg' },
    { id: 2, name: 'Kategoria 2', image: 'assets/img/bg1.jpg' },
    { id: 3, name: 'Kategoria 3', image: 'assets/img/bg1.jpg' },
    { id: 4, name: 'Kategoria 4', image: 'assets/img/bg1.jpg' },
    { id: 5, name: 'Kategoria 5', image: 'assets/img/bg1.jpg' },
    { id: 6, name: 'Kategoria 6', image: 'assets/img/bg1.jpg' },
    { id: 7, name: 'Kategoria 7', image: 'assets/img/bg1.jpg' }
  ];
  
  facts = [
    {
      title: 'Më shumë se 10 vjet përvojë në treg',
      description: 'Pemaj Plastic ka qenë lider në industrinë e produkteve plastike për më shumë se një dekadë. Me ekspertizë të provuar dhe një portofol të gjerë klientësh, ne kemi ndërtuar një reputacion solid bazuar në besueshmëri dhe cilësi.'
    },
    {
      title: 'Produkte me standarde të larta cilësie',
      description: 'Të gjitha produktet tona plastike prodhohen duke përdorur teknologji moderne dhe materiale të zgjedhura me kujdes. Ne përmbushim dhe tejkalojmë standardet ndërkombëtare të cilësisë, duke siguruar që çdo produkt të jetë i qëndrueshëm dhe i sigurt për përdorim.'
    },
    {
      title: 'Zgjidhje të personalizuara për klientët',
      description: 'Ne kuptojmë që çdo klient ka nevoja unike. Prandaj, ofrojmë zgjidhje të personalizuara që përshtaten me kërkesat specifike të projektit tuaj. Ekipi ynë i ekspertëve punon me ju për të krijuar produkte që plotësojnë saktësisht nevojat tuaja.'
    }
  ];
  
  whyUsReasons = [
    {
      title: 'Siguri dhe Transparence',
      description: 'Ne ofrojmë siguri të plotë dhe transparencë në çdo hap të procesit. Klientët tanë kanë qasje të plotë në informacion dhe mund të jenë të sigurtë për cilësinë dhe besueshmërinë e produkteve tona.'
    },
    {
      title: 'Përvojë që ndërton besim',
      description: 'Me vite përvojë në industrinë e produkteve plastike, ne kemi ndërtuar një reputacion të fortë bazuar në besim dhe profesionalizëm. Çdo projekt është një mundësi për të demonstruar ekspertizën tonë.'
    },
    {
      title: 'Më pak stres, më shumë kujdes',
      description: 'Ne e kuptojmë që çdo projekt është i rëndësishëm. Prandaj, ne marrim përsipër të gjithë stresin dhe ofrojmë kujdes të veçantë për çdo detaj, duke ju lënë juve të fokusoni në aspektet e tjera të biznesit tuaj.'
    },
    {
      title: 'Vlera e duhur për çmimin e duhur',
      description: 'Ne ofrojmë vlerë të shkëlqyer për çmime konkurruese. Produktet tona kombinojnë cilësi të lartë me çmime të arsyeshme, duke siguruar që të merrni më shumë për investimin tuaj.'
    },
    {
      title: 'Marrëdhënie që vazhdon',
      description: 'Ne nuk jemi thjesht një furnizues, por një partner i besueshëm që rritet me ju. Marrëdhëniet tona me klientët janë afatgjata dhe të bazuara në besim, komunikim dhe përmbushje të pritshme.'
    }
  ];

  constructor(private router: Router) { }
  
  toggleFact(index: number) {
    if (this.expandedIndex === index) {
      this.expandedIndex = null;
    } else {
      this.expandedIndex = index;
    }
  }
  
  toggleWhyUs(index: number) {
    if (this.expandedWhyUsIndex === index) {
      this.expandedWhyUsIndex = null;
    } else {
      this.expandedWhyUsIndex = index;
    }
  }
  
  // Arrow button navigation
  nextCategory() {
    this.navigateToIndex(this.actualIndex + 1, true);
  }
  
  previousCategory() {
    this.navigateToIndex(this.actualIndex - 1, true);
  }
  
  // Internal navigation method
  private navigateToIndex(targetIndex: number, fromButton: boolean = false) {
    if (!this.isTransitioning && !fromButton) return; // Prevent navigation during jump (except from buttons)
    
    // Clear any pending jump
    if (this.jumpTimeout) {
      clearTimeout(this.jumpTimeout);
      this.jumpTimeout = null;
      this.pendingJump = null;
    }
    
    this.actualIndex = targetIndex;
    this.currentCategoryIndex = ((targetIndex - this.categories.length) % this.categories.length + this.categories.length) % this.categories.length;
    this.updateTranslateX();
    
    // Check if we've reached the end (after original cards)
    if (this.actualIndex >= this.categories.length * 2) {
      // Mark that we have a pending forward jump
      this.pendingJump = 'forward';
      // Jump to the beginning of original cards without animation after transition completes
      this.jumpTimeout = setTimeout(() => {
        // Only execute if this is still the pending jump and hasn't been cancelled
        if (this.pendingJump === 'forward' && this.jumpTimeout) {
          this.isTransitioning = false;
          this.actualIndex = this.categories.length;
          this.currentCategoryIndex = 0;
          this.updateTranslateX();
          this.pendingJump = null;
          // Re-enable transitions after DOM update
          setTimeout(() => {
            this.isTransitioning = true;
            this.jumpTimeout = null;
          }, 20);
        }
      }, 500);
    }
    // Check if we've reached the beginning (before original cards)
    else if (this.actualIndex < this.categories.length) {
      // Mark that we have a pending backward jump
      this.pendingJump = 'backward';
      // Jump to the end of original cards without animation after transition completes
      this.jumpTimeout = setTimeout(() => {
        // Only execute if this is still the pending jump and hasn't been cancelled
        if (this.pendingJump === 'backward' && this.jumpTimeout) {
          this.isTransitioning = false;
          this.actualIndex = this.categories.length * 2 - 1;
          this.currentCategoryIndex = this.categories.length - 1;
          this.updateTranslateX();
          this.pendingJump = null;
          // Re-enable transitions after DOM update
          setTimeout(() => {
            this.isTransitioning = true;
            this.jumpTimeout = null;
          }, 20);
        }
      }, 500);
    }
  }
  
  // Scroll-based navigation (smooth and independent)
  scrollNext() {
    this.navigateToIndex(this.actualIndex + 1, false);
  }
  
  scrollPrevious() {
    this.navigateToIndex(this.actualIndex - 1, false);
  }
  
  updateTranslateX() {
    // Position the first card at the beginning (left side)
    const containerPadding = 20; // Padding from container edges
    const newTranslateX = containerPadding - (this.actualIndex * this.cardWidth);
    
    // Only update if different to avoid unnecessary repaints
    if (Math.abs(this.translateX - newTranslateX) > 0.1) {
      this.translateX = newTranslateX;
    }
  }
  
  onWheel(event: WheelEvent) {
    // Prevent default scrolling only when hovering over carousel
    event.preventDefault();
    event.stopPropagation();
    
    // Handle both vertical (deltaY) and horizontal (deltaX) scrolling for trackpads
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    
    // Accumulate scroll delta for smoother, more responsive scrolling
    this.scrollDelta += delta;
    
    // Threshold for triggering navigation (adjust for sensitivity)
    const threshold = 50;
    
    if (Math.abs(this.scrollDelta) >= threshold) {
      if (this.scrollDelta > 0) {
        // Scrolling right/down - go to next
        this.scrollNext();
      } else {
        // Scrolling left/up - go to previous
        this.scrollPrevious();
      }
      // Reset delta after navigation
      this.scrollDelta = 0;
      
      // Throttle to prevent too rapid scrolling
      if (this.wheelTimeout) {
        clearTimeout(this.wheelTimeout);
      }
      this.wheelTimeout = setTimeout(() => {
        this.wheelTimeout = null;
        this.scrollDelta = 0; // Reset if no more scrolling
      }, 200);
    }
  }
  
  // Touch event handlers for mobile
  onTouchStart(event: TouchEvent) {
    if (event.touches.length === 1) {
      this.touchStartX = event.touches[0].clientX;
      this.touchStartY = event.touches[0].clientY;
      this.isScrolling = false;
    }
  }
  
  onTouchMove(event: TouchEvent) {
    if (event.touches.length === 1) {
      const deltaX = event.touches[0].clientX - this.touchStartX;
      const deltaY = event.touches[0].clientY - this.touchStartY;
      
      // Determine if this is a horizontal scroll
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        this.isScrolling = true;
        event.preventDefault(); // Prevent page scroll
      }
    }
  }
  
  onTouchEnd(event: TouchEvent) {
    if (this.isScrolling && event.changedTouches.length === 1) {
      const deltaX = event.changedTouches[0].clientX - this.touchStartX;
      const threshold = 50; // Minimum swipe distance
      
      if (Math.abs(deltaX) > threshold) {
        if (deltaX > 0) {
          // Swipe right - go to previous
          this.scrollPrevious();
        } else {
          // Swipe left - go to next
          this.scrollNext();
        }
      }
    }
    this.isScrolling = false;
  }
  
  navigateToProduct(categoryId: number) {
    this.router.navigate(['/produktet', categoryId]);
  }
  
  ngOnInit() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.add('landing-page');
    var navbar = document.getElementsByTagName('nav')[0];
    navbar.classList.add('navbar-transparent');
    
    // Initialize carousel position - start at the first original card (after duplicates)
    this.actualIndex = this.categories.length;
    this.currentCategoryIndex = 0;
    this.updateTranslateX();
    
    // Update on window resize
    window.addEventListener('resize', this.resizeHandler);
  }
  ngOnDestroy(){
    var body = document.getElementsByTagName('body')[0];
    body.classList.remove('landing-page');
    var navbar = document.getElementsByTagName('nav')[0];
    navbar.classList.remove('navbar-transparent');
    
    // Remove resize listener
    window.removeEventListener('resize', this.resizeHandler);
    
    // Clear wheel timeout
    if (this.wheelTimeout) {
      clearTimeout(this.wheelTimeout);
    }
    
    // Clear jump timeout
    if (this.jumpTimeout) {
      clearTimeout(this.jumpTimeout);
    }
  }
}
