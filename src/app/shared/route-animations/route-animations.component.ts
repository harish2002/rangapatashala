import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { 
  trigger, 
  transition, 
  style, 
  animate, 
  query 
} from '@angular/animations';

@Component({
  selector: 'app-route-animations',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div [@fadeAnimation]="getRouteAnimationData(outlet)">
      <router-outlet #outlet="outlet"></router-outlet>
    </div>
  `,
  animations: [
    trigger('fadeAnimation', [
      transition('* => *', [
        // Initialize the new page as invisible
        query(':enter', [
          style({
            position: 'relative',
            opacity: 0,
            transform: 'translateY(10px)'
          })
        ], { optional: true }),
        
        // Animate the new page
        query(':enter', [
          animate('0.3s ease-in-out', style({
            opacity: 1,
            transform: 'translateY(0)'
          }))
        ], { optional: true })
      ])
    ])
  ]
})
export class RouteAnimationsComponent {
  /**
   * Extract animation data from the route
   */
  getRouteAnimationData(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'] || 'default';
  }
}
