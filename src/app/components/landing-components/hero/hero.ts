import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss'],
  standalone: true,
  imports: [CommonModule, ButtonModule, RouterModule, RippleModule]
})
export class HeroComponent {
  enrolledStudents = 1000;

  features = [
    { icon: 'pi-users', text: 'Expert Teachers' },
    { icon: 'pi-clock', text: 'Flexible Timing' },
    { icon: 'pi-star', text: '4.9/5 Rating' }
  ];
}
