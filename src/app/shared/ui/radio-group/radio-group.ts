import { Component, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Radio } from '../radio/radio';

@Component({
  selector: 'app-radio-group',
  imports: [Radio],
  template: `<div class="flex flex-col sm:flex-row gap-4 mt-4" role="radiogroup">
    @for (option of options(); track option.value) {
      <app-radio
        class="flex-1"
        [label]="option.label"
        [value]="option.value"
        [selected]="value"
        (select)="select($event)"
      />
    }
  </div>`,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupComponent),
      multi: true,
    },
  ],
})
export class RadioGroupComponent implements ControlValueAccessor {
  options = input.required<{ label: string; value: string }[]>();

  value: string | null = null;
  disabled = false;

  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string | null): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  select(value: string) {
    if (this.disabled) return;

    this.value = value;
    this.onChange(value);
    this.onTouched();
  }
}
