import { Component, inject, input, OnInit, output } from '@angular/core';
import { Email } from '../email';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from "../../shared/input/input.component";

@Component({
  selector: 'app-email-form',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './email-form.component.html',
  styleUrl: './email-form.component.css',
})
export class EmailFormComponent implements OnInit {
  email = input.required<Email>();
  fb = inject(FormBuilder);
  emailForm!: FormGroup;

  emailSubmit = output<Email>();

  ngOnInit(): void {
    this.emailForm = this.fb.group({
      to: [this.email().to, [
        Validators.required,
        Validators.email
      ]],
      from: [{value: this.email().from, disabled: true}],
      subject: [this.email().subject, [Validators.required]],
      text: [this.email().text, [Validators.required]],
    })  
  }

  getControl(controlName: string) {
    return this.emailForm.get(controlName) as FormControl
  }

  onSubmit() {
    if (this.emailForm.invalid) {
      return;
    }

    // console.log(this.emailForm.getRawValue());
    this.emailSubmit.emit(this.emailForm.getRawValue())
  }
}
