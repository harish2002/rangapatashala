import { Component, signal } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { Footer } from './shared/footer/footer';
import { MenuBarComponent } from './shared/header/header';
import { LoaderComponent } from './shared/loader/loader.component';
import { ProgressBarComponent } from './shared/progress-bar/progress-bar.component';
import { RouteTransitionService } from './shared/route-transition.service';
import { CommonModule } from '@angular/common';
import { routeAnimations } from './animations/route-animations';
import { WhatsappButtonComponent } from './shared/whatsapp-button/whatsapp-button.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MenuBarComponent,
    Footer,
    LoaderComponent,
    ProgressBarComponent,
    WhatsappButtonComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [routeAnimations]
})
export class App {
  protected readonly title = signal('rangapatashala');
  loading = false;
  loadingMessage = 'Loading';
  isAdminRoute = false;

  constructor(
    private routeTransitionService: RouteTransitionService,
    private router: Router
  ) {
    // Subscribe to loading state changes
    this.routeTransitionService.loading$.subscribe(loading => {
      this.loading = loading;
    });

    // Subscribe to loading message changes
    this.routeTransitionService.loadingMessage$.subscribe(message => {
      this.loadingMessage = message;
    });

    // Check current route on init
    this.checkAdminRoute(this.router.url);

    // Subscribe to route changes to detect admin routes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.checkAdminRoute(event.urlAfterRedirects);
    });
  }

  private checkAdminRoute(url: string) {
    this.isAdminRoute = url.startsWith('/admin');
  }

  /**
   * Prepare the route for animations by extracting animation data
   */
  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'] || 'default';
  }
}
