import { ResolveFn, Router } from '@angular/router';
import { Email } from './email';
import { inject } from '@angular/core';
import { EmailService } from './email.service';
import { catchError, map, of, throwError } from 'rxjs';

export const emailResolver: ResolveFn<Email | any> = (route, state) => {
  const emailService = inject(EmailService);
  const router = inject(Router);
  const id = route.paramMap.get('id') ?? '';

  return emailService.getEmail(id).pipe(
    map((email) => {
      if (!email || !email.id) {
        router.navigateByUrl('/inbox/not-found');
        throw new Error('Email not found');
      }
      return email;
    }),
    catchError((err) => {
      router.navigateByUrl('/inbox/not-found');
      return throwError(() => err);
    })
  );
};
