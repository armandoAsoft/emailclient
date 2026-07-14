import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const authHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const reqCloned = req.clone({
    withCredentials: true
  });
  
  return next(reqCloned).pipe(
    tap(val => {
      if (val.type === HttpEventType.Sent) {
        console.log('is a type sent');
      }
      if (val.type === HttpEventType.Response) {
        console.log('is a type response');
      }
    })
  );
};
