import { Component, HostListener, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../theme.service';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { AuthService } from '../../services/auth.service';

interface HubSubItem {
  label: string;
  routerLink?: string;
}

interface HubCategory {
  id: string;
  label: string;
  icon: string;
  subItems: HubSubItem[];
}

@Component({
  selector: 'app-menu-bar',
  standalone: true,
  imports: [
    CommonModule,
    ToggleSwitchModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    MenuModule
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class MenuBarComponent {
  authService = inject(AuthService);

  items = [
    { label: 'Home', icon: 'pi pi-fw pi-home', routerLink: '/' },
    { label: 'Courses', icon: 'pi pi-fw pi-calendar', routerLink: '/courses' },
    { label: 'Contact', icon: 'pi pi-fw pi-file', routerLink: '/contact' }
  ];
  mobileMenu = false;

  // Students Hub Mega Menu State
  studentsHubOpen = false;
  mobileHubOpen = false;
  activeHubCategory = 'olympiads';

  studentsHubCategories: HubCategory[] = [
    {
      id: 'olympiads',
      label: 'Olympiads',
      icon: 'pi pi-trophy',
      subItems: [
        { label: 'Maths Olympiads', routerLink: '/courses' },
        { label: 'Science Olympiads', routerLink: '/courses' },
        { label: 'Olympiad Workshops', routerLink: '/courses' },
        { label: 'Previous Papers', routerLink: '/courses' }
      ]
    },
    {
      id: 'board-exams',
      label: 'Board Exams',
      icon: 'pi pi-book',
      subItems: [
        { label: 'Class 6', routerLink: '/courses' },
        { label: 'Class 7', routerLink: '/courses' },
        { label: 'Class 8', routerLink: '/courses' },
        { label: 'Class 9', routerLink: '/courses' },
        { label: 'Class 10', routerLink: '/courses' },
        { label: 'Class 11', routerLink: '/courses' },
        { label: 'Class 12', routerLink: '/courses' }
      ]
    },
    {
      id: 'entrance-exams',
      label: 'Entrance Exams',
      icon: 'pi pi-graduation-cap',
      subItems: [
        { label: 'NEET - Biology', routerLink: '/courses' },
        { label: 'NEET - Chemistry', routerLink: '/courses' },
        { label: 'NEET - Physics', routerLink: '/courses' },
        { label: 'JEE - Mathematics', routerLink: '/courses' },
        { label: 'JEE - Chemistry', routerLink: '/courses' },
        { label: 'JEE - Physics', routerLink: '/courses' }
      ]
    },
    {
      id: 'state-boards',
      label: 'State Boards',
      icon: 'pi pi-map',
      subItems: [
        { label: 'CBSE', routerLink: '/courses' },
        { label: 'ICSE', routerLink: '/courses' },
        { label: 'Tamil Nadu Board', routerLink: '/courses' },
        { label: 'Karnataka Board', routerLink: '/courses' },
        { label: 'Maharashtra Board', routerLink: '/courses' }
      ]
    },
    {
      id: 'ncert-solutions',
      label: 'NCERT Solutions',
      icon: 'pi pi-file-edit',
      subItems: [
        { label: 'Class 6 NCERT', routerLink: '/courses' },
        { label: 'Class 7 NCERT', routerLink: '/courses' },
        { label: 'Class 8 NCERT', routerLink: '/courses' },
        { label: 'Class 9 NCERT', routerLink: '/courses' },
        { label: 'Class 10 NCERT', routerLink: '/courses' },
        { label: 'Class 11 NCERT', routerLink: '/courses' },
        { label: 'Class 12 NCERT', routerLink: '/courses' }
      ]
    },
    {
      id: 'book-solutions',
      label: 'Book Solutions',
      icon: 'pi pi-bookmark',
      subItems: [
        { label: 'RD Sharma', routerLink: '/courses' },
        { label: 'RS Aggarwal', routerLink: '/courses' },
        { label: 'HC Verma', routerLink: '/courses' },
        { label: 'Lakhmir Singh', routerLink: '/courses' }
      ]
    }
  ];

  userMenuItems = [
    { label: 'Dashboard', icon: 'pi pi-home', routerLink: '/dashboard' },
    { label: 'Profile', icon: 'pi pi-user', routerLink: '/profile' },
    { separator: true },
    { label: 'Logout', icon: 'pi pi-sign-out', command: () => this.logout() }
  ];

  @ViewChild('menuBarNav') menuBarNav!: ElementRef;
  @ViewChild('mobileMenuToggle') mobileMenuToggle!: ElementRef;

  constructor(public themeService: ThemeService, private router: Router, private elementRef: ElementRef) {
    // Close mobile menu on route change
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.closeMobileMenu();
        this.closeStudentsHub();
      }
    });
  }

  // Students Hub Methods
  openStudentsHub() {
    this.studentsHubOpen = true;
  }

  closeStudentsHub() {
    this.studentsHubOpen = false;
  }

  toggleStudentsHub() {
    this.studentsHubOpen = !this.studentsHubOpen;
  }

  setActiveCategory(categoryId: string) {
    this.activeHubCategory = categoryId;
  }

  getActiveCategory(): HubCategory | undefined {
    return this.studentsHubCategories.find(cat => cat.id === this.activeHubCategory);
  }

  toggleMobileHub() {
    this.mobileHubOpen = !this.mobileHubOpen;
  }

  toggleMobileMenu() {
    this.mobileMenu = !this.mobileMenu;

    // Add/remove overflow hidden on body to prevent scrolling when menu is open
    if (this.mobileMenu) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
      this.mobileHubOpen = false;
    }
  }

  closeMobileMenu() {
    if (this.mobileMenu) {
      this.mobileMenu = false;
      this.mobileHubOpen = false;
      document.body.classList.remove('menu-open');
    }
  }

  // Listen for clicks outside the menu to close it
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    // If mobile menu is open
    if (this.mobileMenu) {
      // Check if click is outside menu nav and outside toggle button
      const isClickInsideMenu = this.menuBarNav?.nativeElement.contains(event.target);
      const isClickOnToggle = this.mobileMenuToggle?.nativeElement.contains(event.target);

      if (!isClickInsideMenu && !isClickOnToggle) {
        this.closeMobileMenu();
      }
    }
  }

  onThemeSwitchChange() {
    this.themeService.toggleTheme();
  }

  async logout() {
    await this.authService.signOut();
    this.router.navigate(['/']);
  }
}
