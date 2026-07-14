import { ResolveFn, Router } from '@angular/router';
import { Email } from './email';
import { inject } from '@angular/core';
import { EmailService } from './email.service';
import { catchError, EMPTY } from 'rxjs';

export const emailResolver: ResolveFn<Email> = (route, state) => {
  const emailService = inject(EmailService);
  const router = inject(Router);
  const id = route.paramMap.get('id') ?? '';

  return emailService.getEmail(id).pipe(
    catchError(() => {
      router.navigateByUrl('inbox/not-found');
      return EMPTY;
    })
  );
};
