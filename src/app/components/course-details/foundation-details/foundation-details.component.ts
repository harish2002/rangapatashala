import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface FoundationCourse {
    id: number;
    name: string;
    tagline: string;
    features: string[];
    cta: string;
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-foundation-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './foundation-details.component.html',
    styleUrls: ['./foundation-details.component.scss']
})
export class FoundationDetailsComponent {

    foundationCourses: FoundationCourse[] = [
        {
            id: 1,
            name: 'Class 6 Foundation Program',
            tagline: 'Curiosity → Clarity → Confidence',
            features: [
                'Build rock-solid basics in Maths & Science from the start',
                'Learn concepts through logic, visuals & real-life examples',
                'Develop numeracy skills and scientific curiosity early',
                'Step-by-step teaching aligned with NCERT & school syllabus',
                'Interactive classes that make learning enjoyable & stress-free',
                'Regular practice to build confidence and accuracy',
                'Continuous doubt-clearing & gentle mentoring',
                'Creates a strong base for higher classes & competitions'
            ],
            cta: 'Start your child\'s learning journey the right way – Enrol for Class 6 Foundation Program',
            gradient: 'linear-gradient(135deg, #FF9A56 0%, #FFCD67 100%)',
            icon: '🌟',
            badge: 'CLASS 6'
        },
        {
            id: 2,
            name: 'Class 7 Foundation Program',
            tagline: 'Strengthen & Expand Your Knowledge Base',
            features: [
                'Strengthen core concepts with deeper understanding',
                'Emphasis on logical thinking & problem-solving skills',
                'Application-based learning in Physics, Chemistry & Biology',
                'NCERT-focused teaching with advanced question exposure',
                'Regular assessments to track concept mastery',
                'Individual attention in small, focused batches',
                'Encourages curiosity, confidence & classroom excellence',
                'Prepares students for Olympiads & future competitive exams'
            ],
            cta: 'Upgrade your child\'s thinking skills – Join the Class 7 Foundation Program',
            gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
            icon: '📚',
            badge: 'CLASS 7'
        },
        {
            id: 3,
            name: 'Class 8 Foundation Program',
            tagline: 'Bridge School Learning & Competitive Excellence',
            features: [
                'Bridge the gap between school learning & competitive exams',
                'Strong focus on concept application & analytical ability',
                'Maths training for speed, accuracy & multiple approaches',
                'Science taught with clarity, diagrams & real-world relevance',
                'Exposure to Olympiad-level and HOTS questions',
                'Structured testing with performance analysis & guidance',
                'Builds discipline, focus & exam confidence',
                'Sets the rhythm for Class 9 & 10 excellence'
            ],
            cta: 'Prepare your child for academic excellence – Join the Class 8 Foundation Program',
            gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
            icon: '🎯',
            badge: 'CLASS 8'
        },
        {
            id: 4,
            name: 'Class 9 Foundation Program',
            tagline: 'Master Concepts with Depth & Precision',
            features: [
                'Master Class 9 core concepts with depth and precision',
                'Strong alignment with CBSE + NEET/JEE foundation approach',
                'Intensive problem-solving and concept reinforcement',
                'Develop analytical thinking & exam temperament',
                'Regular tests, analysis & personalised mentoring',
                'Focus on eliminating conceptual gaps early',
                'Prepares students for Class 10 pressure & future entrances',
                'Lays the groundwork for NEET / JEE serious preparation'
            ],
            cta: 'Build a strong foundation for future success – Join the Class 9 Foundation Program',
            gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
            icon: '🚀',
            badge: 'CLASS 9'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: FoundationCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
