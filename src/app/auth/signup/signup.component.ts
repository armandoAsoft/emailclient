import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { MatchPassword } from '../validators/match-password';
import { CustomValidators } from '../validators/custom-validators';
import { AsyncCustomValidators } from '../validators/async-custom-validators';
import { InputComponent } from "../../shared/input/input.component";
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent implements OnInit {
  //private matchPassword = inject(MatchPassword)
  private authService = inject(AuthService);
  private router = inject(Router);

  authForm = new FormGroup({
    username: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
        Validators.pattern(/^[a-z0-9]+$/)
      ],
      asyncValidators: [
        AsyncCustomValidators.uniqueUsername()
      ], 
      nonNullable: true
    }),
    password: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(20)
      ],
      nonNullable: true
    }),
    passwordConfirmation: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(20)
      ],
      nonNullable: true
    }),
  }, {
    //validators: [this.matchPassword.validate]
    validators: [CustomValidators.matchPassword()]
  });

  ngOnInit(): void {
    
  }

  get usernameControl(): FormControl {
    return this.authForm.get('username') as FormControl<string>;
  }

  get passwordControl(): FormControl {
    return this.authForm.get('password') as FormControl<string>;
  }

  get passwordConfirmationControl(): FormControl {
    return this.authForm.get('passwordConfirmation') as FormControl<string>;
  }

  get passwordsMatch(): boolean {
    return (this.passwordControl.touched || this.passwordControl.dirty) &&
            (this.passwordConfirmationControl.touched || this.passwordConfirmationControl.dirty) &&
            !!this.authForm.errors
  }

  onSubmit() {
    if (this.authForm.invalid) {
      return;
    }

    this.authService.signup(this.authForm.getRawValue()).subscribe({
      next: response => {
        this.router.navigateByUrl('/inbox');
      },
      error: err => {
        if (!err.status) {
          this.authForm.setErrors({noConnection: true});
        } else {
          this.authForm.setErrors({ unknownError: true})
        }
      }
    });
  }
}
