import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export class CustomValidators {
  static matchPassword(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const { password, passwordConfirmation } = control.value;
      if (password === passwordConfirmation) {
        return null;
      } else {
        return { passwordsDontMatch: true };
      }
    }
  }
}