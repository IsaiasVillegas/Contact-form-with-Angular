import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-label',
  imports: [],
  template: `
    <span
      class="block text-[16px] font-normal text-grey-900 after:content-['*'] after:ml-1 after:text-grey-900 after:text-[18px]"
    >
      {{ text() }}
    </span>
  `,
  styles: ``,
})
export class FormLabel {
  text = input.required<string>();
}
