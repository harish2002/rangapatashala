import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
    selector: 'app-admin-testimonials',
    standalone: true,
    imports: [CommonModule, ButtonModule, TableModule],
    template: `
    <div class="admin-testimonials">
      <div class="page-header">
        <div>
          <h1 class="page-title">Testimonials</h1>
          <p class="page-subtitle">Manage student testimonials and reviews</p>
        </div>
        <button pButton label="Add Testimonial" icon="pi pi-plus" class="add-btn"></button>
      </div>
      <div class="coming-soon">
        <i class="pi pi-star"></i>
        <h2>Testimonials Management</h2>
        <p>This feature is under development. You'll be able to add, edit, and manage student testimonials that appear on your landing page.</p>
      </div>
    </div>
  `,
    styles: [`
    .admin-testimonials { display: flex; flex-direction: column; gap: 1.5rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; }
    .page-title { font-size: 1.5rem; font-weight: 700; margin: 0; color: var(--text-color); }
    .page-subtitle { color: var(--text-color-secondary); margin: 0.25rem 0 0; font-size: 0.9rem; }
    .add-btn { background: linear-gradient(135deg, var(--primary-color) 0%, #a8d41d 100%) !important; border: none !important; border-radius: 10px !important; }
    .coming-soon { 
      background: var(--surface-card); border: 1px solid var(--surface-border); border-radius: 16px; 
      padding: 4rem 2rem; text-align: center; color: var(--text-color-secondary);
    }
    .coming-soon i { font-size: 3rem; color: var(--primary-color); opacity: 0.5; margin-bottom: 1rem; }
    .coming-soon h2 { color: var(--text-color); margin: 0 0 0.5rem; }
    .coming-soon p { max-width: 400px; margin: 0 auto; }
  `]
})
export class AdminTestimonialsComponent { }
