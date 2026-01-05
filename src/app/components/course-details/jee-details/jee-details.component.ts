import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface JeeCourse {
    id: number;
    name: string;
    tagline: string;
    features: string[];
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-jee-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './jee-details.component.html',
    styleUrls: ['./jee-details.component.scss']
})
export class JeeDetailsComponent {

    jeeCourses: JeeCourse[] = [
        {
            id: 1,
            name: 'JEE SUPERSTAR 2.0',
            tagline: 'A year of power-packed precision—designed exclusively for Class 12 passed students aiming for a top-rank comeback in JEE.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Mathematics classes everyday',
                'Daily problem-solving sessions in class',
                'Daily practice problems as per each topic will be provided as PDF to students',
                'Regular Test & AITS',
                '24×7 Doubt Support',
                'Class notes & Handwritten Notes provision',
                'Modules will be provided',
                '1 to 1 Mentorship',
                'Error-log maintenance guidance',
                'Recorded lecture access',
                'Study plan customization',
                'Personal academic mentor',
                'Monthly parent-teacher meetings',
                'One-to-one performance review after each test'
            ],
            gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
            icon: '⭐',
            badge: 'MOST POPULAR'
        },
        {
            id: 2,
            name: 'JEE ROLEX 2.0',
            tagline: 'A strong 2-year foundation program for Class 11 students—build concepts early, master JEE steadily.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Mathematics classes = alternatively 2 classes/day',
                'Daily problem-solving sessions in class',
                'Daily practice problems as per each topic will be provided as PDF to students',
                'Regular Test & AITS',
                '24×7 Doubt Support',
                'Class notes & Handwritten Notes provision',
                'Modules will be provided',
                '1 to 1 Mentorship',
                'Error-log maintenance guidance',
                'Recorded lecture access',
                'Study plan customization',
                'Personal academic mentor',
                'Monthly parent-teacher meetings',
                'One-to-one performance review after each test'
            ],
            gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
            icon: '👑',
            badge: '2-YEAR PROGRAM'
        },
        {
            id: 3,
            name: 'JEE OMEGA 2.0',
            tagline: 'An intensive one-year program for Class 12 students—race ahead with focused preparation and smart strategy.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Mathematics classes = alternatively 2 classes/day',
                'Daily problem-solving sessions in class',
                'Daily practice problems as per each topic will be provided as PDF to students',
                'Regular Test & AITS',
                '24×7 Doubt Support',
                'Class notes & Handwritten Notes provision',
                'Modules will be provided',
                '1 to 1 Mentorship',
                'Error-log maintenance guidance',
                'Recorded lecture access',
                'Study plan customization',
                'Personal academic mentor',
                'Monthly parent-teacher meetings',
                'One-to-one performance review after each test'
            ],
            gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
            icon: '🎯',
            badge: '1-YEAR INTENSIVE'
        },
        {
            id: 4,
            name: 'JEE FAST TRACK 2.0',
            tagline: 'A 4–6 month crash program built for last-lap warriors—high-impact revision, rapid concepts, and exam-ready speed.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Mathematics classes everyday',
                'Daily problem-solving sessions in class',
                'Daily practice problems as per each topic will be provided as PDF to students',
                'Regular Test & AITS',
                '24×7 Doubt Support',
                'Class notes & Handwritten Notes provision',
                'Modules will be provided',
                '1 to 1 Mentorship',
                'Error-log maintenance guidance',
                'Recorded lecture access',
                'Study plan customization',
                'Personal academic mentor',
                'Monthly parent-teacher meetings',
                'One-to-one performance review after each test'
            ],
            gradient: 'linear-gradient(135deg, #EF4444 0%, #F97316 100%)',
            icon: '🚀',
            badge: 'CRASH COURSE'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: JeeCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
