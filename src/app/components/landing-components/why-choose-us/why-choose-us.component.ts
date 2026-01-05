import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-choose-us.component.html',
  styleUrls: ['./why-choose-us.component.scss']
})
export class WhyChooseUsComponent {
  reasons = [
    {
      icon: 'pi-wallet',
      title: 'Affordable Fee Structure',
      description: 'Ranga Patashala delivers high-quality academic coaching at an affordable cost, ensuring excellent value without compromising on teaching standards.',
      highlighted: true
    },
    {
      icon: 'pi-objects-column',
      title: 'Micro-Learning',
      description: 'Focused, bite-sized lessons that break complex concepts into clear, manageable units—helping students master fundamentals quickly and retain them effectively for competitive exams.',
      highlighted: true
    },
    {
      icon: 'pi-users',
      title: 'Highly Experienced & Subject-Specialist Faculty',
      description: 'Our courses are led by expert educators with deep subject mastery, bringing clarity, structure, and real exam insight to every classroom.',
      highlighted: true
    },
    {
      icon: 'pi-sitemap',
      title: 'Small Batch Sizes',
      description: 'Personalized attention with limited students per batch for better interaction.',
      highlighted: true
    },
    {
      icon: 'pi-book',
      title: 'Comprehensive Study Material',
      description: 'In-depth, regularly updated study materials designed to cover all relevant topics thoroughly.',
      highlighted: true
    },
    {
      icon: 'pi-desktop',
      title: 'Tech-Enabled Learning',
      description: 'Integration of digital tools and online resources for flexible and enhanced learning experiences.',
      highlighted: true
    },
    {
      icon: 'pi-chart-line',
      title: 'Effective Test Series',
      description: 'Regular mock tests and assessments to track progress and improve exam performance.',
      highlighted: true
    },
    {
      icon: 'pi-phone',
      title: 'Regular Parent & Mentor Check-ins',
      description: 'Consistent updates and structured interactions keep parents informed and ensure timely academic guidance, so every student stays on track and accountable.',
      highlighted: true
    },
    {
      icon: 'pi-heart',
      title: 'Personalized Mentorship',
      description: 'Emphasis on mentorship and guidance, addressing both academic and emotional needs of students.',
      highlighted: true
    }
  ];
}
