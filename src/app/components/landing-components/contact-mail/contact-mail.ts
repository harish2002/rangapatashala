import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-contact-mail',
  templateUrl: './contact-mail.html',
  styleUrls: ['./contact-mail.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule, ButtonModule]
})
export class ContactMailComponent {
  email = '';
  isSubmitting = false;

  onSubmit() {
    if (!this.email) return;
    
    this.isSubmitting = true;
    
    // Simulate API call
    setTimeout(() => {
      console.log('Email submitted:', this.email);
      // Here you could integrate with your form service
      alert('Thank you for your interest! We\'ll contact you soon.');
      this.email = '';
      this.isSubmitting = false;
    }, 1000);
  }
}
