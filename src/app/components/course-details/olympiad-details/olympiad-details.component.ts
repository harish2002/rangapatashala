import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface OlympiadCourse {
    id: number;
    name: string;
    tagline: string;
    eligibility: string;
    features: string[];
    outcome: string;
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-olympiad-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './olympiad-details.component.html',
    styleUrls: ['./olympiad-details.component.scss']
})
export class OlympiadDetailsComponent {

    olympiadCourses: OlympiadCourse[] = [
        {
            id: 1,
            name: 'NTSE Preparation',
            tagline: 'National Talent Search Examination – India\'s most prestigious scholarship exam for Class 10 students.',
            eligibility: 'Class 10 Students',
            features: [
                'Complete MAT (Mental Ability Test) preparation with logical reasoning mastery',
                'SAT (Scholastic Aptitude Test) coverage for Science, Maths & Social Science',
                'State-level and National-level exam pattern practice',
                'Previous 10 years question papers analysis and practice',
                'Weekly mock tests simulating actual NTSE exam conditions',
                'Shortcut techniques for quick problem solving',
                'Time management strategies for both Stage 1 & Stage 2',
                'One-on-one doubt clearing sessions',
                'Performance tracking and personalized feedback',
                'Study material designed by NTSE scholars'
            ],
            outcome: 'Students will be fully prepared to crack NTSE Stage 1 & Stage 2, qualifying for the prestigious NTSE scholarship.',
            gradient: 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
            icon: '🏆',
            badge: 'NTSE'
        },
        {
            id: 2,
            name: 'NSO Preparation',
            tagline: 'National Science Olympiad – Develop scientific aptitude and compete at national and international levels.',
            eligibility: 'Classes 1-12',
            features: [
                'Comprehensive coverage of NSO syllabus for all class levels',
                'Concept-based learning with practical applications',
                'Higher Order Thinking Skills (HOTS) question practice',
                'Achievers section preparation for top rankers',
                'Previous years SOF NSO papers analysis',
                'Level 1 and Level 2 exam preparation',
                'Scientific reasoning and logical deduction training',
                'Interactive quizzes and concept reinforcement',
                'Mock tests with detailed performance analysis',
                'Tips and tricks for solving complex science problems'
            ],
            outcome: 'Students will develop strong scientific reasoning skills and be ready to excel in NSO Level 1 & Level 2.',
            gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
            icon: '🔬',
            badge: 'NSO'
        },
        {
            id: 3,
            name: 'IMO Preparation',
            tagline: 'International Mathematical Olympiad – Master mathematical problem-solving at an international standard.',
            eligibility: 'Classes 1-12',
            features: [
                'Foundation to advanced level mathematical concepts',
                'Logical reasoning and mathematical aptitude development',
                'Achievers section advanced problem-solving techniques',
                'Previous years IMO question papers with solutions',
                'Level 1 and Level 2 comprehensive preparation',
                'Number theory, algebra, geometry & combinatorics mastery',
                'Speed calculation and mental math training',
                'Competitive math tricks and shortcuts',
                'Weekly math olympiad mock tests',
                'Personalized attention for concept clarity'
            ],
            outcome: 'Students will gain mathematical excellence and problem-solving prowess to compete at international olympiad levels.',
            gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
            icon: '🧮',
            badge: 'IMO'
        },
        {
            id: 4,
            name: 'IEO Preparation',
            tagline: 'International English Olympiad – Excel in English language skills and compete globally.',
            eligibility: 'Classes 1-12',
            features: [
                'Comprehensive English grammar and vocabulary building',
                'Reading comprehension and passage analysis',
                'Spoken and written English skill development',
                'Achievers section advanced preparation',
                'Previous years IEO papers practice',
                'Word power, idioms, and phrases mastery',
                'Sentence correction and error spotting',
                'Creative writing and expression skills',
                'Mock tests with SOF IEO exam pattern',
                'Personalized feedback on language improvement'
            ],
            outcome: 'Students will achieve excellence in English language skills and perform confidently in IEO examinations.',
            gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
            icon: '📖',
            badge: 'IEO'
        },
        {
            id: 5,
            name: 'KVPY/INSPIRE Preparation',
            tagline: 'Kishore Vaigyanik Protsahan Yojana – Nurture your passion for science research and win prestigious fellowships.',
            eligibility: 'Classes 11-12 & 1st Year UG',
            features: [
                'Complete syllabus coverage for Physics, Chemistry, Maths & Biology',
                'Aptitude test (Stage 1) comprehensive preparation',
                'Interview preparation with mock interviews',
                'Research aptitude and scientific thinking development',
                'Previous years KVPY papers with detailed solutions',
                'Conceptual clarity through application-based learning',
                'Problem-solving strategies for objective questions',
                'Regular tests and performance evaluation',
                'Guidance from KVPY scholars and mentors',
                'INSPIRE award preparation included'
            ],
            outcome: 'Students will be prepared to clear KVPY aptitude test and interview, securing fellowship for research career.',
            gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
            icon: '🎓',
            badge: 'KVPY'
        },
        {
            id: 6,
            name: 'Junior Science Olympiad',
            tagline: 'Build early scientific foundation and prepare for national and international science competitions.',
            eligibility: 'Classes 1-5',
            features: [
                'Age-appropriate science concepts and experiments',
                'Fun and interactive learning methodology',
                'Observation and reasoning skill development',
                'Introduction to scientific method and inquiry',
                'Activity-based learning with hands-on experiments',
                'Picture-based questions and visual learning',
                'Basic logical and analytical thinking',
                'Encouragement of curiosity and questioning',
                'Regular assessments with fun quizzes',
                'Parent involvement sessions for home practice'
            ],
            outcome: 'Young learners will develop a strong foundation in science and a lifelong curiosity for learning.',
            gradient: 'linear-gradient(135deg, #06B6D4 0%, #0EA5E9 100%)',
            icon: '🌟',
            badge: 'JUNIOR'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: OlympiadCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
