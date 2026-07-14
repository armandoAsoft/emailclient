import { afterNextRender, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { EmailService } from '../email.service';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-email-index',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './email-index.component.html',
  styleUrl: './email-index.component.css',
})
export class EmailIndexComponent implements OnInit{
  emails: any[] = [];
  private emailService = inject(EmailService);
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    afterNextRender(() => {
      this.emailService.getEmails().subscribe(emails => {
        this.emails = [...emails];
        this.cdr.detectChanges();
      });
    });
  }

  ngOnInit(): void {
    
  }
}
