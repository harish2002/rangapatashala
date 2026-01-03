import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-image-scroll',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './image-scroll.html',
    styleUrls: ['./image-scroll.scss']
})
export class ImageScrollComponent {
    images = [
        { src: '/assets/scroll-1.png', alt: 'Gallery Image 1' },
        { src: '/assets/scroll-2.png', alt: 'Gallery Image 2' },
        { src: '/assets/scroll-3.png', alt: 'Gallery Image 3' },
        { src: '/assets/scroll-4.png', alt: 'Gallery Image 4' },
        { src: '/assets/scroll-5.png', alt: 'Gallery Image 5' }
    ];
}
