import { Component, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-checkbox',
  imports: [Icon],
  template: `<label class="cursor-pointer flex items-center gap-6" [class.opacity-50]="disabled">
    <input
      type="checkbox"
      class="sr-only peer"
      [checked]="checked"
      [disabled]="disabled"
      (change)="onInputChange($event)"
    />

    <Icon
      [name]="checked ? 'check' : 'square'"
      class="transition peer-focus:ring-2 peer-focus:ring-green-600"
    />

    <span class="text-[16px] font-normal text-grey-900">
      {{ label() }}
    </span>
  </label>`,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor {
  label = input.required<string>();

  checked = false;
  disabled = false;

  private onChange = (value: boolean) => {};
  private onTouched = () => {};

  writeValue(value: boolean): void {
    this.checked = value;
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

  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;

    this.onChange(this.checked);
    this.onTouched();
  }
}
