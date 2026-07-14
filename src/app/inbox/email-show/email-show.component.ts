import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Email } from '../email';
import { DomSanitizer } from '@angular/platform-browser';
import { EmailReplyComponent } from "../email-reply/email-reply.component";

@Component({
  selector: 'app-email-show',
  imports: [EmailReplyComponent],
  templateUrl: './email-show.component.html',
  styleUrl: './email-show.component.css',
})
export class EmailShowComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  email!: Email;

  ngOnInit(): void {
    this.route.data.subscribe(({ email }) => {
      email.html = this.sanitizer.bypassSecurityTrustHtml(email.html);
      this.email = email;
    });
  }
}
