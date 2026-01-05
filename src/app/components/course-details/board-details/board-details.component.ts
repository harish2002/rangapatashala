import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

interface BoardCourse {
    id: number;
    name: string;
    tagline: string;
    subjectsCovered: string[];
    features: string[];
    gradient: string;
    icon: string;
    badge: string;
}

@Component({
    selector: 'app-board-details',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './board-details.component.html',
    styleUrls: ['./board-details.component.scss']
})
export class BoardDetailsComponent {

    class10Courses: BoardCourse[] = [
        {
            id: 1,
            name: 'Class 10 CBSE Board',
            tagline: 'Comprehensive CBSE board preparation with NCERT-aligned curriculum for academic excellence.',
            subjectsCovered: ['Science', 'Maths', 'English', 'Social Science', 'Hindi'],
            features: [
                'Live Interactive Classes aligned strictly with the CBSE–NCERT syllabus',
                '2 classes per day (alternate subjects) for balanced preparation',
                'Daily in-class numericals & concept-based problem solving',
                'Topic-wise practice worksheets (PDFs) mapped to NCERT learning outcomes',
                'Regular chapter tests & unit tests',
                '24×7 doubt support via academic channels',
                'Structured class notes + exam-oriented handwritten notes',
                'CBSE-focused study modules with assertion–reason & case-based questions',
                'One-to-one mentorship & performance tracking',
                'Error-log maintenance guidance for exam improvement',
                'Recorded lecture access for revision & missed classes',
                'Personalised study plan based on CBSE weightage & weak areas',
                'Dedicated academic mentor for each student',
                'Monthly Parent–Teacher Meetings',
                'One-to-one performance review after every major test'
            ],
            gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
            icon: '📘',
            badge: 'CBSE'
        },
        {
            id: 2,
            name: 'Class 10 ICSE Board',
            tagline: 'In-depth ICSE preparation covering the detailed syllabus with concept-driven approach.',
            subjectsCovered: ['Physics', 'Chemistry', 'Biology', 'Maths', 'History', 'Geography', 'English', 'Hindi'],
            features: [
                'Live concept-driven classes covering the detailed ICSE syllabus',
                '2 to 3 subject-wise classes per day (rotational) for concept reinforcement',
                'Daily numerical problem-solving & theory application sessions',
                'Topic-wise ICSE-style practice sheets (PDFs) with structured answers',
                'Regular tests & ICSE-pattern mock exams',
                '24×7 doubt-solving support',
                'Detailed class notes + structured handwritten notes',
                'ICSE-specific modules focusing on definitions, derivations & diagrams',
                'Personalised one-to-one mentorship',
                'Error-log tracking for theory & numericals',
                'Recorded lectures for revision',
                'Customised study plans as per ICSE internal assessment & board prep',
                'Assigned personal academic mentor',
                'Monthly Parent–Teacher interactions',
                'Individual post-test performance analysis sessions'
            ],
            gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
            icon: '📗',
            badge: 'ICSE'
        },
        {
            id: 3,
            name: 'Class 10 IGCSE (Cambridge)',
            tagline: 'Cambridge IGCSE preparation with skill-based learning aligned to international standards.',
            subjectsCovered: ['Physics', 'Chemistry', 'Biology', 'Maths', 'Economics', 'History', 'Geography', 'English', 'Hindi'],
            features: [
                'Live interactive lessons aligned with Cambridge IGCSE syllabus',
                '2 to 3 classes per day (alternate sciences) focusing on skill-based learning',
                'Daily application-based & structured question practice',
                'Topic-wise worksheets (PDFs) mapped to Cambridge assessment objectives',
                'Regular topic tests, paper-wise mocks & benchmark assessments',
                '24×7 doubt support for conceptual and exam-style questions',
                'Digital class notes + concise handwritten summaries',
                'Cambridge-style learning modules (Core & Extended)',
                'One-to-one academic mentoring',
                'Error-log strategy for structured & extended response questions',
                'Recorded sessions for revision',
                'Customised study plans as per exam board & student level',
                'Dedicated subject mentor',
                'Monthly parent–mentor academic reviews',
                'Individual test feedback & performance improvement meetings'
            ],
            gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
            icon: '📙',
            badge: 'IGCSE'
        }
    ];

    class12Courses: BoardCourse[] = [
        {
            id: 1,
            name: 'Class 12 CBSE Board',
            tagline: 'Complete CBSE Class 12 preparation with NCERT focus and board-pattern practice.',
            subjectsCovered: ['Physics', 'Chemistry', 'Biology / Mathematics', 'English'],
            features: [
                'Live interactive lectures strictly as per CBSE–NCERT syllabus',
                '2 classes per day (alternate subjects) ensuring balanced coverage',
                'Daily numerical & application-based problem solving in class',
                'Topic-wise practice problems (PDFs) aligned with NCERT examples & exercises',
                'Regular chapter tests, unit tests & CBSE-pattern mock exams',
                'All India Test Series (AITS) for national-level benchmarking',
                '24×7 doubt-solving support',
                'Structured class notes + exam-oriented handwritten notes',
                'NCERT-focused study modules with assertion–reason & case-study questions',
                'One-to-one mentorship & performance monitoring',
                'Error-log maintenance for exam improvement',
                'Recorded lecture access for revision & backup learning',
                'Customised study plans based on board weightage & internal assessments',
                'Dedicated personal academic mentor',
                'Monthly Parent–Teacher Meetings',
                'Individual post-test performance reviews'
            ],
            gradient: 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
            icon: '📕',
            badge: 'CBSE'
        },
        {
            id: 2,
            name: 'Class 12 ISC Board',
            tagline: 'Comprehensive ISC preparation covering the concept-heavy syllabus with structured learning.',
            subjectsCovered: ['Physics', 'Chemistry', 'Biology / Mathematics', 'English'],
            features: [
                'Live in-depth classes covering the concept-heavy ISC syllabus',
                '2 rotational subject classes per day for structured learning',
                'Daily numerical, derivation & theory-application sessions',
                'Topic-wise ISC-style worksheets (PDFs) with structured answers',
                'Regular school-level & board-pattern assessments',
                'All India Test Series for performance benchmarking',
                '24×7 doubt-clearing support',
                'Detailed class notes + structured handwritten notes',
                'ISC-specific modules focusing on derivations, definitions & diagrams',
                'One-to-one personalised mentorship',
                'Error-log guidance for theory & calculation-based questions',
                'Recorded lecture access for revision',
                'Personalised study plans aligned to ISC marking schemes',
                'Assigned personal academic mentor',
                'Monthly Parent–Teacher interactions',
                'One-to-one post-test academic counselling'
            ],
            gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
            icon: '📓',
            badge: 'ISC'
        },
        {
            id: 3,
            name: 'Class 12 Cambridge AS & A Level',
            tagline: 'Cambridge AS & A Level preparation with skill-based mastery and international standards.',
            subjectsCovered: ['Physics', 'Chemistry', 'Biology', 'Psychology'],
            features: [
                'Live concept-driven lessons aligned with Cambridge AS & A Level syllabi',
                '2 focused sessions per day (alternate subjects) for skill-based mastery',
                'Daily structured, data-response & calculation-based problem solving',
                'Topic-wise worksheets (PDFs) mapped to Cambridge assessment objectives',
                'Regular topic tests, paper-wise mocks & exam-style assessments',
                'Benchmark testing aligned with international standards',
                '24×7 doubt support for conceptual & exam-strategy queries',
                'Concise digital notes + structured handwritten summaries',
                'Cambridge-aligned learning modules (Paper-wise & topic-wise)',
                'One-to-one academic mentoring',
                'Error-log strategy for structured & extended response questions',
                'Recorded lecture access for revision',
                'Customised study plans as per AS / A Level pathways',
                'Dedicated subject-specific mentor',
                'Monthly parent–mentor academic reviews',
                'Individual performance analysis after every test'
            ],
            gradient: 'linear-gradient(135deg, #06B6D4 0%, #0EA5E9 100%)',
            icon: '📔',
            badge: 'AS & A LEVEL'
        }
    ];

    constructor(private router: Router) { }

    onEnroll(course: BoardCourse) {
        this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
