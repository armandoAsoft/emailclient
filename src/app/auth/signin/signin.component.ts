import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from "../../shared/input/input.component";
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css',
})
export class SigninComponent {
  fb = inject(FormBuilder).nonNullable;
  authService = inject(AuthService);
  router = inject(Router);

  authForm = this.fb.group({
    username: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
        Validators.pattern(/^[a-z0-9]+$/)
      ]],
    password: ['', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(20)
    ]]
  })

  get usernameControl() {
    return this.authForm.get('username') as FormControl
  }

  get passwordControl() {
    return this.authForm.get('password') as FormControl
  }

  onSubmit() {
    if (this.authForm.invalid) return;

    this.authService.signin(this.authForm.value).subscribe({
      next: () => {
        this.router.navigateByUrl('/inbox');
      },
      error: ({error}) => {
        if (error.username || error.password) {
          this.authForm.setErrors({credentials: true});
        }
      }
    });
  }
}
