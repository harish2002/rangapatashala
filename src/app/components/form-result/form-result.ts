import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-form-result',
  standalone: true,
  imports: [CommonModule, ButtonModule, RouterModule],
  templateUrl: './form-result.html',
  styleUrls: ['./form-result.scss']
})
export class FormResultComponent implements OnInit {
  success = false;
  formType: 'demo' | 'enrollment' = 'demo';
  message = '';
  title = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.success = params['success'] === 'true';
      this.formType = params['type'] || 'demo';
      
      if (this.success) {
        this.title = 'Thank You!';
        this.message = this.formType === 'demo' 
          ? 'Your demo session request has been submitted successfully. We\'ll contact you within 24 hours to confirm your session.'
          : 'Your enrollment inquiry has been submitted successfully. Our team will reach out to you shortly with next steps.';
      } else {
        this.title = 'Submission Failed';
        this.message = 'We encountered an issue while processing your request. Please try again or contact us directly for assistance.';
      }
    });
  }

  goToHome() {
    this.router.navigate(['/']);
  }

  goToCourses() {
    this.router.navigate(['/courses']);
  }

  goToContact() {
    this.router.navigate(['/contact']);
  }

  tryAgain() {
    this.router.navigate(['/demo-session']);
  }
}
