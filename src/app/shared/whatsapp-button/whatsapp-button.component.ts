import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a 
      href="https://wa.me/917358895387?text=Hi%20Rangapatashala!%20I'm%20interested%20in%20learning%20more%20about%20your%20courses." 
      target="_blank" 
      rel="noopener noreferrer"
      class="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <i class="pi pi-whatsapp"></i>
      <span class="tooltip">Chat with us!</span>
    </a>
  `,
  styles: [`
    .whatsapp-fab {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 56px;
      height: 56px;
      background: #25D366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.75rem;
      box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
      z-index: 1000;
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .whatsapp-fab:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 25px rgba(37, 211, 102, 0.5);
    }

    .whatsapp-fab:hover .tooltip {
      opacity: 1;
      transform: translateX(-100%) translateY(-50%) scale(1);
    }

    .tooltip {
      position: absolute;
      right: 70px;
      top: 50%;
      transform: translateX(-100%) translateY(-50%) scale(0.9);
      background: var(--surface-card);
      color: var(--text-color);
      padding: 0.5rem 1rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 500;
      white-space: nowrap;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      opacity: 0;
      transition: all 0.3s ease;
      pointer-events: none;
    }

    .tooltip::after {
      content: '';
      position: absolute;
      right: -6px;
      top: 50%;
      transform: translateY(-50%);
      border-left: 6px solid var(--surface-card);
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
    }

    @media (max-width: 480px) {
      .whatsapp-fab {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        bottom: 16px;
        right: 16px;
      }

      .tooltip {
        display: none;
      }
    }
  `]
})
export class WhatsappButtonComponent { }
