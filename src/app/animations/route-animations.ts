import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
  // Default transition animation
  transition('* <=> *', [
    // Set up the entering and leaving pages
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%'
      })
    ], { optional: true }),
    
    // Current page moves out
    query(':leave', [
      style({ opacity: 1 }),
      animate('0.2s ease-out', style({ 
        opacity: 0,
        transform: 'translateY(-10px)'
      }))
    ], { optional: true }),
    
    // New page moves in
    query(':enter', [
      style({ 
        opacity: 0,
        transform: 'translateY(10px)'
      }),
      animate('0.3s ease-in-out', style({ 
        opacity: 1,
        transform: 'translateY(0)'
      }))
    ], { optional: true })
  ]),
  
  // Special transition between home and course pages
  transition('HomePage <=> CoursesPage', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%'
      })
    ], { optional: true }),
    
    group([
      query(':leave', [
        style({ opacity: 1 }),
        animate('0.3s ease-out', style({ 
          opacity: 0,
          transform: 'scale(0.95)'
        }))
      ], { optional: true }),
      
      query(':enter', [
        style({ 
          opacity: 0,
          transform: 'scale(1.05)'
        }),
        animate('0.3s 0.1s ease-in', style({ 
          opacity: 1,
          transform: 'scale(1)'
        }))
      ], { optional: true })
    ])
  ])
]);
