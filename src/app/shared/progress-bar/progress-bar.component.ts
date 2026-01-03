import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { RouteTransitionService } from '../route-transition.service';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-bar.html',
  styleUrls: ['./progress-bar.scss']
})
export class ProgressBarComponent implements OnInit, OnDestroy {
  progress: number = 0;
  visible: boolean = false;
  private subscription: Subscription = new Subscription();

  constructor(private routeTransitionService: RouteTransitionService) {}

  ngOnInit(): void {
    // Subscribe to loading state
    this.subscription.add(
      this.routeTransitionService.loading$.subscribe(loading => {
        this.visible = loading;
        if (!loading) {
          // Reset progress after hiding with a delay
          setTimeout(() => {
            this.progress = 0;
          }, 500);
        }
      })
    );

    // Subscribe to progress updates
    this.subscription.add(
      this.routeTransitionService.progress$.subscribe(progress => {
        this.progress = progress;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
