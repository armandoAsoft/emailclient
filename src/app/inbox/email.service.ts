import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Email } from './email';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private rootUrl = 'https://api.angular-email.com'
  private http = inject(HttpClient);

  getEmails() {
    return this.http.get<Partial<Email[]>>(`${this.rootUrl}/emails`);
  }

  getEmail(id: string) {
    return this.http.get<Email>(`${this.rootUrl}/emails/${id}`)
  }

  sendEmail(email: Email) {
    return this.http.post(`${this.rootUrl}/emails`, email);
  }
}
