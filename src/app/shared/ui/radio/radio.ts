import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-radio',
  imports: [Icon],
  template: `<label
    class="w-full flex items-center gap-4 p-3 pl-6 border-2 rounded-lg focus-within:ring-2 focus-within:ring-green-600 focus-within:ring-offset-2 cursor-pointer transition-all duration-200"
    [class]="selected() === value() ? 'border-green-600' : 'border-grey-500'"
    [class.bg-green-200]="selected() === value()"
  >
    <input
      type="radio"
      aria-checked="true/false"
      class="sr-only peer"
      name="enquiryType"
      [value]="value()"
      [checked]="selected() === value()"
      (change)="onChange()"
    />

    <Icon
      [name]="selected() === value() ? 'radioSelected' : 'radio'"
      styles="w-5 h-5 transition-all duration-200"
    />

    <span class="text-[16px] font-normal text-grey-900">
      {{ label() }}
    </span>
  </label> `,
  styles: ``,
})
export class Radio {
  label = input.required<string>();
  value = input.required<string>();
  selected = input<string | null>(null);

  select = output<string>();

  onChange() {
    this.select.emit(this.value());
  }
}
