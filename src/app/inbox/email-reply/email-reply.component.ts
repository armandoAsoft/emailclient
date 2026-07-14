import { Component, computed, effect, inject, input, OnChanges, OnInit, signal } from '@angular/core';
import { ModalComponent } from "../../shared/modal/modal.component";
import { EmailFormComponent } from "../email-form/email-form.component";
import { Email } from '../email';
import { EmailService } from '../email.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-email-reply',
  imports: [ModalComponent, EmailFormComponent],
  templateUrl: './email-reply.component.html',
  styleUrl: './email-reply.component.css',
})
export class EmailReplyComponent {
  showModal = signal(false);
  email = input.required<Email>();

  noReply = computed(() => {
    return this.email().from.includes('bounce');
  });

  emailReply = computed(() => {
    this.email();
    const text = this.email().text.replace(/\n/gi, '\n> ');

    return {
      ...this.email(),
      from: this.email().to,
      to: this.email().from,
      subject: `RE: ${this.email().subject}`,
      text: `\n\n\n----------- ${this.email().from} wrote:\n> ${text}`
    };
  });

  emailService = inject(EmailService);

  onSubmit(email: Email) {
    this.emailService.sendEmail(email).subscribe(() => {
      this.showModal.set(false);
    });
  }

}
