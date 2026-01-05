import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface NeetCourse {
    id: number;
    name: string;
    tagline: string;
    features: string[];
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-neet-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './neet-details.component.html',
    styleUrls: ['./neet-details.component.scss']
})
export class NeetDetailsComponent {

    neetCourses: NeetCourse[] = [
        {
            id: 1,
            name: 'NEET SUPERSTAR 2.0',
            tagline: 'A year of power-packed precision—designed exclusively for Class 12 passed students aiming for a top-rank comeback in NEET.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Biology classes everyday',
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
            gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
            icon: '⭐',
            badge: 'MOST POPULAR'
        },
        {
            id: 2,
            name: 'NEET ROLEX 2.0',
            tagline: 'A strong 2-year foundation program for Class 11 students—build concepts early, master NEET steadily.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Biology classes = alternatively 2 classes/day',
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
            gradient: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
            icon: '👑',
            badge: '2-YEAR PROGRAM'
        },
        {
            id: 3,
            name: 'NEET OMEGA 2.0',
            tagline: 'An intensive one-year program for Class 12 students—race ahead with focused preparation and smart strategy.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Biology classes = alternatively 2 classes/day',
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
            gradient: 'linear-gradient(135deg, #11998E 0%, #38EF7D 100%)',
            icon: '🎯',
            badge: '1-YEAR INTENSIVE'
        },
        {
            id: 4,
            name: 'NEET FAST TRACK 2.0',
            tagline: 'A 4–6 month crash program built for last-lap warriors—high-impact revision, rapid concepts, and exam-ready speed.',
            features: [
                'Live Lectures',
                'Physics + Chemistry + Biology classes everyday',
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
            gradient: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
            icon: '🚀',
            badge: 'CRASH COURSE'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: NeetCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
