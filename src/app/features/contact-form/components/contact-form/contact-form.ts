import { Component, inject, signal } from '@angular/core';
import { FormLabel } from '../../../../shared/ui/form-label/form-label';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CheckboxComponent } from '../../../../shared/ui/checkbox/checkbox';
import { RadioGroupComponent } from '../../../../shared/ui/radio-group/radio-group';
import { FormError } from '../../../../shared/ui/form-error/form-error';
import { SuccessToast } from '../../../../shared/ui/success-toast/success-toast';

@Component({
  selector: 'app-contact-form',
  imports: [
    FormLabel,
    ReactiveFormsModule,
    CheckboxComponent,
    RadioGroupComponent,
    FormError,
    SuccessToast,
  ],
  template: `
    <form
      [formGroup]="form"
      (ngSubmit)="submit()"
      class="mx-auto w-full max-w-183.75 bg-white p-6 sm:p-9 rounded-2xl"
    >
      <h2 class="text-3xl font-bold text-grey-900 mb-7">Contact Us</h2>

      <div class="space-y-6 mb-8">
        <div class="flex flex-col sm:flex-row gap-5">
          <div class="flex-1/2">
            <label for="firstName">
              <app-form-label text="First Name" />
            </label>
            <input
              formControlName="firstName"
              type="text"
              id="firstName"
              name="firstName"
              class="mt-1.25 text-grey-900 w-full p-3 pl-6 rounded-lg border-2 border-grey-500 focus:outline-none focus:border-green-600 cursor-pointer transition hover:border-green-600"
              [class.border-red]="isInvalid('firstName')"
            />
            <app-form-error [control]="form.controls.firstName" [submitted]="submitted" />
          </div>

          <div class="flex-1/2">
            <label for="lastName">
              <app-form-label text="Last Name" />
            </label>
            <input
              formControlName="lastName"
              type="text"
              id="lastName"
              name="lastName"
              class="mt-1.25 text-grey-900 w-full p-3 pl-6 rounded-lg border-2 border-grey-500 focus:outline-none focus:border-green-600 cursor-pointer transition hover:border-green-600"
              [class.border-red]="isInvalid('lastName')"
            />

            <app-form-error [control]="form.controls.lastName" [submitted]="submitted" />
          </div>
        </div>

        <div>
          <label for="email">
            <app-form-label text="Email Address" />
          </label>
          <input
            formControlName="email"
            type="email"
            id="email"
            name="email"
            class="mt-1.25 text-grey-900 w-full p-3 pl-6 rounded-lg border-2 border-grey-500 focus:outline-none focus:border-green-600 cursor-pointer transition hover:border-green-600"
            [class.border-red]="isInvalid('email')"
          />
          <app-form-error [control]="form.controls.email" [submitted]="submitted" />
        </div>

        <div>
          <h3>
            <app-form-label text="Query Type" />
          </h3>

          <app-radio-group
            formControlName="enquiryType"
            [options]="[
              { label: 'General Enquiry', value: 'general' },
              { label: 'Support Request', value: 'support' },
            ]"
          />
          <app-form-error
            [control]="form.controls.enquiryType"
            [submitted]="submitted"
            field="enquiryType"
          />
        </div>

        <div>
          <label for="message">
            <app-form-label text="Message" />
          </label>

          <textarea
            formControlName="message"
            name="message"
            id="message"
            rows="9"
            class="h-61 sm:h-26 mt-1.25 text-grey-900 w-full p-3 pl-6 rounded-lg border-2 border-grey-500 focus:outline-none focus:border-green-600"
            [class.border-red]="isInvalid('message')"
          ></textarea>
          <app-form-error [control]="form.controls.message" [submitted]="submitted" />
        </div>

        <div class="mb-10">
          <app-checkbox label="I consent to being contacted by the team" formControlName="terms" />
          <app-form-error [control]="form.controls.terms" [submitted]="submitted" field="terms" />
        </div>
      </div>

      <button
        type="submit"
        class="w-full p-4 rounded-lg cursor-pointer text-white font-bold bg-green-600 hover:bg-grey-900 transition"
      >
        Submit
      </button>
    </form>

    <app-success-toast
      [show]="showSuccess()"
      title="Message Sent!"
      message="Thanks for completing the form. We'll be in touch soon!"
    />
  `,
  styles: ``,
})
export class ContactForm {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    enquiryType: this.fb.control<string | null>(null, Validators.required),
    message: ['', Validators.required],
    terms: [false, Validators.requiredTrue],
  });

  submitted = false;
  showSuccess = signal(false);

  isInvalid(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return !!(control.invalid && (control.touched || this.submitted));
  }

  submit() {
    this.submitted = true;
    // console.log(this.form.value);

    if (this.form.invalid) return;

    this.showSuccess.set(true);

    this.form.reset();

    this.form.reset({
      firstName: '',
      lastName: '',
      email: '',
      enquiryType: null,
      message: '',
      terms: false,
    });

    this.submitted = false;

    setTimeout(() => this.showSuccess.set(false), 2000);
  }
}
