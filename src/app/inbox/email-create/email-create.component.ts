import { Component, effect, inject, signal } from '@angular/core';
import { ModalComponent } from "../../shared/modal/modal.component";
import { EmailFormComponent } from '../email-form/email-form.component';
import { Email } from '../email';
import { AuthService } from '../../auth/auth.service';
import { EmailService } from '../email.service';

@Component({
  selector: 'app-email-create',
  imports: [ModalComponent, EmailFormComponent],
  templateUrl: './email-create.component.html',
  styleUrl: './email-create.component.css',
})
export class EmailCreateComponent {
  showModal = signal(false);
  emailService = inject(EmailService);
  authService = inject(AuthService);
  
  email: Email = {
    id: '',
    to: '',
    subject: '',
    html: '',
    text: '',
    from: ''
  }

  constructor() {
    effect(() => {
      this.email.from = `${this.authService.username()}@angular-email.com`;
    })
  }

  onSubmit(email: Email) {
    this.emailService.sendEmail(email).subscribe(() => {
      this.showModal.set(false);
    });
  }
}
