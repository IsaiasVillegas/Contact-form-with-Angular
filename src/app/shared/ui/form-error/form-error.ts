import { Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-form-error',
  imports: [],
  template: ` <p class="text-[16px] text-red-600 mt-2.5">{{ errorMessage }}</p> `,
  styles: ``,
})
export class FormError {
  control = input.required<AbstractControl | null>();
  submitted = input<boolean>(false);
  field = input<string>();

  get errorMessage(): string | null {
    const control = this.control();
    const submitted = this.submitted();

    if (!control || !control.errors || (!control.touched && !submitted)) {
      return null;
    }

    if (control.errors['required']) {
      if (this.field() === 'enquiryType') {
        return 'Please select a query type';
      }

      if (this.field() === 'terms') {
        return 'To submit this form, please consent to being contacted';
      }

      return 'This field is required';
    }

    if (control.errors['email']) {
      return 'Please enter a valid email address';
    }

    if (control.errors['terms']) {
      return 'To submit this form, please consent to being contacted';
    }

    return null;
  }
}
