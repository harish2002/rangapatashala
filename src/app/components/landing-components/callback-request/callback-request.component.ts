import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectButtonModule } from 'primeng/selectbutton';
import { EmailService } from '../../../services/email.service';

@Component({
    selector: 'app-callback-request',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        ButtonModule,
        SelectButtonModule
    ],
    templateUrl: './callback-request.component.html',
    styleUrls: ['./callback-request.component.scss']
})
export class CallbackRequestComponent {
    fullName: string = '';
    mobileNumber: string = '';
    courseMode: string = 'Online';

    courseModeOptions = [
        { label: 'Online', value: 'Online' },
        { label: 'Classroom', value: 'Classroom' }
    ];

    isSubmitting = false;
    submitSuccess = false;

    constructor(private emailService: EmailService) { }

    onSubmit() {
        if (!this.fullName || !this.mobileNumber) {
            return;
        }

        this.isSubmitting = true;

        const callbackData = {
            name: this.fullName,
            email: 'callback@request.com',
            phone: this.mobileNumber,
            subject: `Callback Request - ${this.courseMode} Mode`,
            message: `Callback requested for ${this.courseMode} classes. Phone: ${this.mobileNumber}`,
            wantsUpdates: true
        };

        this.emailService.sendContactFormNotification(callbackData).subscribe({
            next: () => {
                this.isSubmitting = false;
                this.submitSuccess = true;
                this.fullName = '';
                this.mobileNumber = '';
                this.courseMode = 'Online';

                setTimeout(() => {
                    this.submitSuccess = false;
                }, 5000);
            },
            error: () => {
                this.isSubmitting = false;
                // Still show success to user (fail silently)
                this.submitSuccess = true;
                setTimeout(() => {
                    this.submitSuccess = false;
                }, 5000);
            }
        });
    }
}
