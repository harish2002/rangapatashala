import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

interface ProgramCard {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  gradient: string;
  icon: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  features: string[];
  badge: string;
  route: string;
}

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
  styleUrls: ['./courses.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule],
})
export class CoursesComponent implements OnInit {
  constructor(private router: Router) { }

  programCards: ProgramCard[] = [
    {
      id: 1,
      name: 'Foundation Program',
      subtitle: 'Classes 6-10',
      description: 'Build strong fundamentals in Math, Science & English with expert guidance',
      image: 'personal tutoring.png',
      gradient: 'linear-gradient(135deg, #FF9A56 0%, #FFCD67 50%, #FFE066 100%)',
      icon: '📚',
      originalPrice: 15999,
      discountedPrice: 8999,
      discount: 44,
      features: ['Live Classes', 'Study Material', 'Weekly Tests'],
      badge: 'POPULAR',
      route: '/courses/foundation'
    },
    {
      id: 2,
      name: 'NEET',
      subtitle: 'Medical Entrance',
      description: 'Comprehensive NEET preparation with top faculty and result-oriented approach',
      image: 'neet.png',
      gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 50%, #6EE7B7 100%)',
      icon: '🏥',
      originalPrice: 24999,
      discountedPrice: 14999,
      discount: 40,
      features: ['Expert Faculty', 'Test Series', 'Doubt Sessions'],
      badge: 'BESTSELLER',
      route: '/courses/neet'
    },
    {
      id: 3,
      name: 'JEE',
      subtitle: 'Engineering Entrance',
      description: 'Master JEE Main & Advanced with structured curriculum and practice',
      image: 'jee.png',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 50%, #93C5FD 100%)',
      icon: '⚡',
      originalPrice: 24999,
      discountedPrice: 14999,
      discount: 40,
      features: ['PCM Coverage', 'Mock Tests', 'Problem Solving'],
      badge: 'TRENDING',
      route: '/courses/jee'
    },
    {
      id: 4,
      name: 'Board Excellence',
      subtitle: '10th & 12th Boards',
      description: 'Excel in board exams with focused preparation and revision strategies',
      image: 'board exam.png',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 50%, #D946EF 100%)',
      icon: '🎓',
      originalPrice: 12999,
      discountedPrice: 6999,
      discount: 46,
      features: ['Board Pattern', 'Revision Notes', 'Sample Papers'],
      badge: 'NEW',
      route: '/courses/board'
    },
    {
      id: 5,
      name: 'Olympiads',
      subtitle: 'NTSE & Olympiad Prep',
      description: 'Prepare for competitive exams like NTSE, NSO, IMO & more',
      image: 'Gemini_Generated_Image_bekagybekagybeka.png',
      gradient: 'linear-gradient(135deg, #EF4444 0%, #F97316 50%, #FBBF24 100%)',
      icon: '🏆',
      originalPrice: 9999,
      discountedPrice: 5499,
      discount: 45,
      features: ['Aptitude Training', 'Previous Papers', 'Shortcuts'],
      badge: 'LIMITED',
      route: '/courses/olympiads'
    },
    {
      id: 6,
      name: 'Hindi & English Foundation',
      subtitle: 'Language Skills',
      description: 'Master language skills with grammar, comprehension & writing expertise',
      image: 'hindi and english (1).png',
      gradient: 'linear-gradient(135deg, #06B6D4 0%, #0EA5E9 50%, #3B82F6 100%)',
      icon: '📝',
      originalPrice: 7999,
      discountedPrice: 3999,
      discount: 50,
      features: ['Grammar', 'Speaking Skills', 'Writing Practice'],
      badge: 'SPECIAL',
      route: '/courses/languages'
    }
  ];

  ngOnInit() { }

  onExplore(program: ProgramCard) {
    this.router.navigate([program.route]);
  }

  onEnroll(program: ProgramCard) {
    this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: program.name } });
  }

  bookDemo() {
    this.router.navigate(['/demo-session']);
  }

  contactCounselor() {
    this.router.navigate(['/contact']);
  }
}
