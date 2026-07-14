import { inject } from "@angular/core";
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from "@angular/forms";
import { catchError, map, Observable, of } from "rxjs";
import { AuthService } from "../auth.service";

export class AsyncCustomValidators {
  
  static uniqueUsername(): AsyncValidatorFn {
    const authService = inject(AuthService);

    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      const {value} = control;

      return authService.usernameAvailable(value).pipe(
        map(value => {
          if (value.available) {
            return null;
          }
          return of({nonUniqueUsername: true});
        }),
        catchError(err => {
          if (err.error.username) {
            return of({nonUniqueUsername: true});
          } else {
            return of({noConnection: true})
          }
        })
      )
    }
  }
}