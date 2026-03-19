import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatDialog } from '@angular/material/dialog';
import { FormControl } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { ProductService, Product } from './services/product.service';
import { CartService } from './services/cart.service';
import { ProductDetailsDialogComponent } from './components/product-details-dialog/product-details-dialog.component';
import { UserProfileDialogComponent } from './components/user-profile-dialog/user-profile-dialog.component';
import { PreferencesDialogComponent } from './components/preferences-dialog/preferences-dialog.component';
import { AccountSecurityDialogComponent } from './components/account-security-dialog/account-security-dialog.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  
  isExpanded = true;
  isMobile = false;
  showSubmenu: boolean = false;
  isShowing = false;
  showSubSubMenu: boolean = false;
  
  searchControl = new FormControl();
  filteredProducts$!: Observable<Product[]>;
  allProducts: Product[] = [];
  
  notifications = [
    { title: 'New Order Received', message: 'Order #39281 just placed.', time: '5m ago', unread: true, icon: 'shopping_bag', color: '#3b82f6' },
    { title: 'Low Stock Alert', message: 'Mechanical Keyboards are below 10 units.', time: '1h ago', unread: true, icon: 'warning', color: '#f59e0b' },
    { title: 'Promotion Ended', message: 'Summer sale campaign has concluded.', time: '2h ago', unread: false, icon: 'campaign', color: '#10b981' }
  ];

  cartItemCount = 0;
  private cartSub!: Subscription;
  private themeSub!: Subscription;
  isDarkTheme = false;

  constructor(
    private breakpointObserver: BreakpointObserver,
    public dialog: MatDialog,
    private productService: ProductService,
    private cartService: CartService,
    private themeService: ThemeService
  ) {}

  ngOnInit() {
    this.breakpointObserver.observe([Breakpoints.Handset])
      .subscribe(result => {
        this.isMobile = result.matches;
        if (this.isMobile) {
          this.isExpanded = false;
        } else {
          this.isExpanded = true;
        }
      });

    this.productService.products$.subscribe(products => {
      this.allProducts = products;
      // trigger filter update manually if needed
      this.searchControl.updateValueAndValidity();
    });

    this.cartSub = this.cartService.items$.subscribe(items => {
      this.cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    });

    this.themeSub = this.themeService.darkMode$.subscribe((isDark: boolean) => {
      this.isDarkTheme = isDark;
    });

    this.filteredProducts$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      map(value => typeof value === 'string' ? value : value?.name),
      map(name => name ? this._filter(name) : this.allProducts.slice())
    );

    this.productService.startPolling(5000); // Polling mocked data basically does nothing but initializes
  }

  ngOnDestroy() {
    if (this.cartSub) this.cartSub.unsubscribe();
    if (this.themeSub) this.themeSub.unsubscribe();
  }

  private _filter(name: string): Product[] {
    const filterValue = name.toLowerCase();
    return this.allProducts.filter(option => 
      option.name.toLowerCase().includes(filterValue) || 
      option.category.toLowerCase().includes(filterValue)
    );
  }

  openProductDetails(product: Product) {
    this.dialog.open(ProductDetailsDialogComponent, {
      width: this.isMobile ? '95vw' : '600px',
      maxWidth: '95vw',
      data: product,
      panelClass: 'pro-dialog-panel'
    });
    this.searchControl.setValue('');
  }

  // --- Sidenav Interactions ---
  mouseenter() {
    if (!this.isExpanded) {
      this.isShowing = true;
    }
  }

  mouseleave() {
    if (!this.isExpanded) {
      this.isShowing = false;
    }
  }

  toggleSidenav() {
    if (this.isMobile) {
      this.sidenav.toggle();
      this.isExpanded = true; 
    } else {
      this.isExpanded = !this.isExpanded;
    }
  }

  onMouseEnter() {
    if (!this.isExpanded) {
      this.isShowing = true; // Reveal labels purely via CSS/hover if preferred, or keep logic
    }
  }

  onMouseLeave() {
    if (!this.isExpanded) {
      this.isShowing = false;
    }
  }

  // --- Header Actions ---
  isFullscreen = false;
  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
    if (this.isFullscreen) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  get unreadNotificationsCount() {
    return this.notifications.filter(n => n.unread).length;
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.unread = false);
  }

  openUserProfile() {
    this.dialog.open(UserProfileDialogComponent, {
      width: this.isMobile ? '95vw' : '450px',
      maxWidth: '95vw',
      panelClass: 'pro-dialog-panel'
    });
  }

  openPreferences() {
    this.dialog.open(PreferencesDialogComponent, {
      width: this.isMobile ? '95vw' : '500px',
      maxWidth: '95vw',
      panelClass: 'pro-dialog-panel'
    });
  }

  openAccountSecurity() {
    this.dialog.open(AccountSecurityDialogComponent, {
      width: this.isMobile ? '95vw' : '500px',
      maxWidth: '95vw',
      panelClass: 'pro-dialog-panel'
    });
  }
}