import { JsonPipe } from '@angular/common';
import { Component, computed, inject, Injector, input, OnInit, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ControlEvent, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent implements OnInit{
  private injector = inject(Injector);
  label = input<string>();
  control = input.required<FormControl>();
  inputType = input<string>();
  controlType = input<string>('input');

  private changeEventForm!: Signal<ControlEvent | undefined>

  showErrors = computed(() => {
    this.changeEventForm();
    return (this.control().dirty || this.control().touched) && this.control().invalid;
  });

  ngOnInit(): void {
    this.changeEventForm = toSignal(this.control().events, {injector: this.injector});
  }
}
