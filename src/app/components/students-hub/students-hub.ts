import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface HubSubItem {
    label: string;
    description: string;
    routerLink: string;
    icon: string;
}

interface HubCategory {
    id: string;
    label: string;
    icon: string;
    description: string;
    subItems: HubSubItem[];
}

@Component({
    selector: 'app-students-hub',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './students-hub.html',
    styleUrls: ['./students-hub.scss']
})
export class StudentsHubComponent {
    activeCategory = 'olympiads';

    categories: HubCategory[] = [
        {
            id: 'olympiads',
            label: 'Olympiads',
            icon: 'pi pi-trophy',
            description: 'Excel in competitive exams and showcase your talent at national and international levels.',
            subItems: [
                { label: 'Maths Olympiads', description: 'Prepare for IMO, RMO, PRMO and more', routerLink: '/courses', icon: 'pi pi-calculator' },
                { label: 'Science Olympiads', description: 'Excel in NSO, ISO and other science competitions', routerLink: '/courses', icon: 'pi pi-globe' },
                { label: 'Olympiad Workshops', description: 'Live interactive sessions with experts', routerLink: '/courses', icon: 'pi pi-video' },
                { label: 'Previous Papers', description: 'Practice with past year questions', routerLink: '/courses', icon: 'pi pi-file' }
            ]
        },
        {
            id: 'board-exams',
            label: 'Board Exams',
            icon: 'pi pi-book',
            description: 'Comprehensive preparation for board examinations across all classes.',
            subItems: [
                { label: 'Class 6', description: 'Foundation building for young minds', routerLink: '/courses', icon: 'pi pi-star' },
                { label: 'Class 7', description: 'Strengthening core concepts', routerLink: '/courses', icon: 'pi pi-star' },
                { label: 'Class 8', description: 'Preparing for advanced topics', routerLink: '/courses', icon: 'pi pi-star' },
                { label: 'Class 9', description: 'Pre-board exam preparation', routerLink: '/courses', icon: 'pi pi-star' },
                { label: 'Class 10', description: 'Complete board exam preparation', routerLink: '/courses', icon: 'pi pi-star-fill' },
                { label: 'Class 11', description: 'Senior secondary foundation', routerLink: '/courses', icon: 'pi pi-star' },
                { label: 'Class 12', description: 'Board exam mastery', routerLink: '/courses', icon: 'pi pi-star-fill' }
            ]
        },
        {
            id: 'entrance-exams',
            label: 'Entrance Exams',
            icon: 'pi pi-graduation-cap',
            description: 'Crack competitive entrance exams with comprehensive preparation.',
            subItems: [
                { label: 'NEET - Biology', description: 'Complete NEET Biology preparation', routerLink: '/courses', icon: 'pi pi-heart' },
                { label: 'NEET - Chemistry', description: 'Master Chemistry for NEET', routerLink: '/courses', icon: 'pi pi-server' },
                { label: 'NEET - Physics', description: 'Physics concepts for NEET', routerLink: '/courses', icon: 'pi pi-bolt' },
                { label: 'JEE - Mathematics', description: 'Advanced Maths for JEE', routerLink: '/courses', icon: 'pi pi-calculator' },
                { label: 'JEE - Chemistry', description: 'Complete JEE Chemistry', routerLink: '/courses', icon: 'pi pi-server' },
                { label: 'JEE - Physics', description: 'JEE Physics preparation', routerLink: '/courses', icon: 'pi pi-bolt' }
            ]
        },
        {
            id: 'state-boards',
            label: 'State Boards',
            icon: 'pi pi-map',
            description: 'State-specific curriculum and exam preparation.',
            subItems: [
                { label: 'CBSE', description: 'Central Board curriculum', routerLink: '/courses', icon: 'pi pi-building' },
                { label: 'ICSE', description: 'ICSE board preparation', routerLink: '/courses', icon: 'pi pi-building' },
                { label: 'Tamil Nadu Board', description: 'TN State Board syllabus', routerLink: '/courses', icon: 'pi pi-map-marker' },
                { label: 'Karnataka Board', description: 'Karnataka State syllabus', routerLink: '/courses', icon: 'pi pi-map-marker' },
                { label: 'Maharashtra Board', description: 'Maharashtra State curriculum', routerLink: '/courses', icon: 'pi pi-map-marker' }
            ]
        },
        {
            id: 'ncert-solutions',
            label: 'NCERT Solutions',
            icon: 'pi pi-file-edit',
            description: 'Chapter-wise NCERT solutions for all subjects and classes.',
            subItems: [
                { label: 'Class 6 NCERT', description: 'All subjects covered', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 7 NCERT', description: 'Complete solutions', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 8 NCERT', description: 'Detailed explanations', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 9 NCERT', description: 'Exam-focused solutions', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 10 NCERT', description: 'Board exam solutions', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 11 NCERT', description: 'Senior secondary', routerLink: '/courses', icon: 'pi pi-book' },
                { label: 'Class 12 NCERT', description: 'Complete coverage', routerLink: '/courses', icon: 'pi pi-book' }
            ]
        },
        {
            id: 'book-solutions',
            label: 'Book Solutions',
            icon: 'pi pi-bookmark',
            description: 'Solutions for popular reference books and textbooks.',
            subItems: [
                { label: 'RD Sharma', description: 'Mathematics solutions', routerLink: '/courses', icon: 'pi pi-calculator' },
                { label: 'RS Aggarwal', description: 'Maths & Reasoning', routerLink: '/courses', icon: 'pi pi-calculator' },
                { label: 'HC Verma', description: 'Physics solutions', routerLink: '/courses', icon: 'pi pi-bolt' },
                { label: 'Lakhmir Singh', description: 'Science solutions', routerLink: '/courses', icon: 'pi pi-globe' }
            ]
        }
    ];

    setActiveCategory(categoryId: string): void {
        this.activeCategory = categoryId;
    }

    getActiveCategory(): HubCategory | undefined {
        return this.categories.find(cat => cat.id === this.activeCategory);
    }
}
