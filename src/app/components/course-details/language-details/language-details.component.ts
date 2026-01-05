import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface LanguageCourse {
    id: number;
    name: string;
    tagline: string;
    features: string[];
    outcome: string;
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-language-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './language-details.component.html',
    styleUrls: ['./language-details.component.scss']
})
export class LanguageDetailsComponent {

    languageCourses: LanguageCourse[] = [
        {
            id: 1,
            name: 'Hindi Foundation Program',
            tagline: 'Build strong Hindi language fundamentals with structured learning and guided practice.',
            features: [
                'Structured learning to build strong Hindi language fundamentals',
                'Focus on reading skills including pronunciation and comprehension',
                'Guided practice in writing – sentence formation, paragraphs, and short essays',
                'Systematic teaching of Hindi grammar and vocabulary',
                'Speaking activities to improve confidence and fluency in Hindi',
                'Regular practice exercises and feedback for steady improvement',
                'Interactive sessions to encourage active participation and expression'
            ],
            outcome: 'By the end of this course, students will be able to read, write, and speak Hindi confidently and effectively.',
            gradient: 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
            icon: '🇮🇳',
            badge: 'HINDI'
        },
        {
            id: 2,
            name: 'English Foundation Program',
            tagline: 'Concept-based approach to build strong English language foundations with practical skills.',
            features: [
                'Concept-based approach to build strong English language foundations',
                'Development of reading comprehension and vocabulary',
                'Step-by-step training in writing skills – grammar, sentences, and short compositions',
                'Focus on spoken English through interactive and practical activities',
                'Grammar taught in a simple, application-oriented manner',
                'Regular speaking, writing, and listening practice',
                'Continuous feedback to improve accuracy and confidence'
            ],
            outcome: 'By the end of this course, students will be able to read, write, and speak English fluently and with confidence.',
            gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
            icon: '📚',
            badge: 'ENGLISH'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: LanguageCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
