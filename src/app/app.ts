import { Component, signal, computed, Signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs/operators';
import { Immediate } from 'rxjs/internal/util/Immediate';


@Component({
  selector: 'app-root',
  imports: [
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  
})
export class App {
  protected readonly title = signal('computedSignal');
  personalForm!: FormGroup;
  contactForm!: FormGroup;

 firstNameSignal: Signal<string>;
  lastNameSignal: Signal<string>;
  emailSignal: Signal<string>;
  phoneSignal: Signal<string>;

  summarySignal = computed(() => ({
    firstName: this.firstNameSignal(),
    lastName: this.lastNameSignal(),
    email: this.emailSignal(),
    phone: this.phoneSignal(),
  }));

  constructor(private fb: FormBuilder) {
    this.personalForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
    });

    this.contactForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

      this.firstNameSignal = toSignal(this.personalForm.get('firstName')!.valueChanges, { initialValue: '' });
      this.lastNameSignal = toSignal(this.personalForm.get('lastName')!.valueChanges, { initialValue: '' });
      this.emailSignal = toSignal(this.contactForm.get('email')!.valueChanges, { initialValue: '' });
      this.phoneSignal = toSignal(this.contactForm.get('phone')!.valueChanges, { initialValue: '' });

      const search$ = toObservable(this.firstNameSignal);

      // Apply debounceTime
      search$.pipe(debounceTime(3000)).subscribe((term) => {
        console.log('Debounced value:', term);
      });

      // For Immediate
      effect(() => {
        const term = this.firstNameSignal();
        console.log('term', term)
      })
  } 

  submit() {
    console.log('Form Submitted:', this.summarySignal());
  }
}
