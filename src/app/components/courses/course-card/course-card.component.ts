import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.component.scss'],
  standalone: true,
  imports: [CardModule, CommonModule, ButtonModule, SkeletonModule]
})
export class CourseCardComponent implements OnInit {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() rating?: number;
  @Input() duration?: string;
  @Input() students?: string;
  @Input() price?: string;
  @Input() image?: string;
  @Input() tags?: string[];
  @Input() features?: string[];
  @Input() teacher?: string;
  @Input() batchSize?: number;
  @Input() noOfEnrolled?: number;
  @Output() demo = new EventEmitter<void>();
  @Output() enroll = new EventEmitter<void>();

  // fallback - use gradient placeholder instead
  useGradientPlaceholder = false;
  imageLoading = true;
  imageError = false;

  // Parsed features from the curly brace format
  parsedFeatures: string[] = [];

  // Course-specific gradients and icons
  gradientStyles: { [key: string]: { gradient: string; icon: string } } = {
    'microbatch': { gradient: 'linear-gradient(135deg, #86A819 0%, #a8d41d 50%, #60a5fa 100%)', icon: 'pi-users' },
    'personal': { gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 50%, #D946EF 100%)', icon: 'pi-user' },
    'neet': { gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 50%, #6EE7B7 100%)', icon: 'pi-heart' },
    'jee': { gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 50%, #93C5FD 100%)', icon: 'pi-bolt' },
    'foundation': { gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #FDE68A 100%)', icon: 'pi-book' },
    'doubt': { gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #FBCFE8 100%)', icon: 'pi-question-circle' },
    'default': { gradient: 'linear-gradient(135deg, #86A819 0%, #a8d41d 100%)', icon: 'pi-graduation-cap' }
  };

  ngOnInit() {
    // Parse features - remove curly braces and split by comma
    this.parseFeatures();

    // If no image or empty image, use gradient placeholder
    if (!this.image || this.image.trim() === '') {
      this.useGradientPlaceholder = true;
      this.imageLoading = false;
    } else {
      const img = new Image();
      img.src = this.image;
      if (img.complete) {
        this.imageLoading = false;
      }
    }
  }

  parseFeatures() {
    if (!this.features) return;

    this.parsedFeatures = [];

    // Handle if features is a string (single feature text with curly braces)
    if (typeof this.features === 'string') {
      let cleanFeature = (this.features as string).replace(/^\{|\}$/g, '').trim();
      if (cleanFeature.includes(',')) {
        this.parsedFeatures = cleanFeature.split(',').map(f => f.trim()).filter(f => f.length > 0);
      } else if (cleanFeature.length > 0) {
        this.parsedFeatures.push(cleanFeature);
      }
      return;
    }

    // Handle if features is an array
    if (Array.isArray(this.features) && this.features.length > 0) {
      this.features.forEach(feature => {
        // Remove curly braces if present
        let cleanFeature = String(feature).replace(/^\{|\}$/g, '').trim();

        // If it contains commas, split into multiple features
        if (cleanFeature.includes(',')) {
          const splitFeatures = cleanFeature.split(',').map(f => f.trim()).filter(f => f.length > 0);
          this.parsedFeatures.push(...splitFeatures);
        } else if (cleanFeature.length > 0) {
          this.parsedFeatures.push(cleanFeature);
        }
      });
    }
  }

  onImgLoaded() {
    this.imageLoading = false;
  }

  onImgError(event: HTMLImageElement) {
    this.imageError = true;
    this.imageLoading = false;
    this.useGradientPlaceholder = true;
  }

  getGradientStyle(): { gradient: string; icon: string } {
    const lower = this.title.toLowerCase();
    if (lower.includes('micro') || lower.includes('batch')) return this.gradientStyles['microbatch'];
    if (lower.includes('personal') || lower.includes('tutoring') || lower.includes('1-on-1') || lower.includes('one')) return this.gradientStyles['personal'];
    if (lower.includes('neet') || lower.includes('biology') || lower.includes('medical')) return this.gradientStyles['neet'];
    if (lower.includes('jee') || lower.includes('engineering') || lower.includes('physics')) return this.gradientStyles['jee'];
    if (lower.includes('foundation') || lower.includes('class 6') || lower.includes('class 7') || lower.includes('class 8')) return this.gradientStyles['foundation'];
    if (lower.includes('doubt') || lower.includes('clearing')) return this.gradientStyles['doubt'];
    return this.gradientStyles['default'];
  }

  getIcon(title: string) {
    const lower = title.toLowerCase();
    if (lower.includes('neet')) return 'pi-heart';
    if (lower.includes('jee')) return 'pi-bolt';
    if (lower.includes('class 10')) return 'pi-chart-line';
    if (lower.includes('micro') || lower.includes('batch')) return 'pi-users';
    if (lower.includes('personal') || lower.includes('tutor')) return 'pi-user';
    return 'pi-book';
  }
}
