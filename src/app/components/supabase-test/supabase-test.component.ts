import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupabaseTestService } from '../../services/supabase-test.service';
import { EmailService } from '../../services/email.service';

@Component({
  selector: 'app-supabase-test',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="test-container">
      <h3>Supabase Connection Test</h3>
      
      <div class="test-section">
        <button (click)="testConnection()" [disabled]="loading">
          Test Connection
        </button>
        <div *ngIf="connectionResult" 
             [class]="'result ' + (connectionResult.success ? 'success' : 'error')">
          {{ connectionResult.message }}
          <span *ngIf="connectionResult.count !== undefined">
            (Total courses: {{ connectionResult.count }})
          </span>
        </div>
      </div>

      <div class="test-section">
        <button (click)="testQuery()" [disabled]="loading">
          Test Simple Query
        </button>
        <div *ngIf="queryResult" 
             [class]="'result ' + (queryResult.success ? 'success' : 'error')">
          {{ queryResult.message }}
          <pre *ngIf="queryResult.data">{{ queryResult.data | json }}</pre>
        </div>
      </div>

      <div class="test-section">
        <button (click)="testEmail()" [disabled]="loading">
          Test Email Notification
        </button>
        <div *ngIf="emailResult" 
             [class]="'result ' + (emailResult.success ? 'success' : 'error')">
          {{ emailResult.message }}
          <pre *ngIf="emailResult.data">{{ emailResult.data | json }}</pre>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .test-container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .test-section {
      margin: 20px 0;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    
    button {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    
    .result {
      margin-top: 10px;
      padding: 10px;
      border-radius: 4px;
    }
    
    .result.success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }
    
    .result.error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    
    pre {
      margin: 10px 0;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 4px;
      overflow-x: auto;
    }
  `]
})
export class SupabaseTestComponent {
  loading = false;
  connectionResult: any = null;
  queryResult: any = null;
  emailResult: any = null;

  constructor(
    private supabaseTest: SupabaseTestService,
    private emailService: EmailService
  ) {}

  testConnection() {
    this.loading = true;
    this.connectionResult = null;
    
    this.supabaseTest.testConnection().subscribe({
      next: (result) => {
        this.connectionResult = result;
        this.loading = false;
      },
      error: (error) => {
        this.connectionResult = {
          success: false,
          message: `Connection error: ${error.message || error}`
        };
        this.loading = false;
      }
    });
  }

  testQuery() {
    this.loading = true;
    this.queryResult = null;
    
    this.supabaseTest.testSimpleQuery().subscribe({
      next: (result) => {
        this.queryResult = result;
        this.loading = false;
      },
      error: (error) => {
        this.queryResult = {
          success: false,
          message: `Query error: ${error.message || error}`
        };
        this.loading = false;
      }
    });
  }

  testEmail() {
    this.loading = true;
    this.emailResult = null;
    
    this.emailService.testEmail().subscribe({
      next: (result) => {
        this.emailResult = {
          success: true,
          message: 'Email test completed successfully!',
          data: result
        };
        this.loading = false;
      },
      error: (error) => {
        this.emailResult = {
          success: false,
          message: `Email test failed: ${error.message || error}`
        };
        this.loading = false;
      }
    });
  }
}
