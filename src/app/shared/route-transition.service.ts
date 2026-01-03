import { Injectable } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RouteTransitionService {
  // Global loading state
  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  // Custom loading message
  private loadingMessageSubject = new BehaviorSubject<string>('Loading');
  loadingMessage$ = this.loadingMessageSubject.asObservable();

  // Progress value for progress bar (0-100)
  private progressSubject = new BehaviorSubject<number>(0);
  progress$ = this.progressSubject.asObservable();

  // Store the interval ID to clear it when needed
  private progressIntervalId: any = null;

  constructor(private router: Router) {
    this.initRouterEvents();
  }

  /**
   * Initialize router event listeners
   */
  private initRouterEvents() {
    this.router.events
      .pipe(
        filter(
          event => 
            event instanceof NavigationStart ||
            event instanceof NavigationEnd ||
            event instanceof NavigationCancel ||
            event instanceof NavigationError
        )
      )
      .subscribe(event => {
        if (event instanceof NavigationStart) {
          this.startLoading('Loading page...');
        } else {
          this.endLoading();
        }
      });
  }

  /**
   * Start the loading animation
   * @param message Optional custom message to display
   */
  startLoading(message: string = 'Loading') {
    this.loadingMessageSubject.next(message);
    this.loadingSubject.next(true);
    this.resetProgress();
    this.simulateProgress();
  }

  /**
   * End the loading animation
   */
  endLoading() {
    this.progressSubject.next(100); // Complete the progress
    
    // Clear the interval
    if (this.progressIntervalId) {
      clearInterval(this.progressIntervalId);
      this.progressIntervalId = null;
    }
    
    // Short delay to show the complete state before hiding
    setTimeout(() => {
      this.loadingSubject.next(false);
    }, 300);
  }

  /**
   * Update progress manually
   * @param value Progress percentage (0-100)
   */
  updateProgress(value: number) {
    this.progressSubject.next(Math.min(100, Math.max(0, value)));
  }

  /**
   * Reset progress to 0
   */
  resetProgress() {
    this.progressSubject.next(0);
  }

  /**
   * Simulate progress for indeterminate loading scenarios
   * Increases gradually to 90% then waits for explicit completion
   */
  private simulateProgress() {
    // Clear any existing interval
    if (this.progressIntervalId) {
      clearInterval(this.progressIntervalId);
    }
    
    this.progressIntervalId = setInterval(() => {
      const currentProgress = this.progressSubject.value;
      
      if (currentProgress >= 90) {
        clearInterval(this.progressIntervalId);
        this.progressIntervalId = null;
        return;
      }
      
      // Gradually slow down the progress as it approaches 90%
      let increment: number;
      if (currentProgress < 30) increment = 10;
      else if (currentProgress < 60) increment = 5;
      else if (currentProgress < 80) increment = 3;
      else increment = 1;
      
      this.progressSubject.next(Math.min(90, currentProgress + increment));
    }, 300);
  }
}
