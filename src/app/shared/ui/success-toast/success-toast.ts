import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-success-toast',
  imports: [Icon],
  template: `
    @if (show()) {
      <div
        class="fixed top-6 left-1/2 -translate-x-1/2 bg-grey-900 text-white px-6 py-6 rounded-xl shadow-lg flex flex-col gap-2 animate-fade-in z-50"
      >
        <div class="flex items-center gap-3">
          <Icon [name]="'success'" />
          <span class="text-[19px] font-normal">
            {{ title() }}
          </span>
        </div>
        <p class="text-green-200">{{ message() }}</p>
      </div>
    }
  `,
  styles: ``,
})
export class SuccessToast {
  show = input<boolean>(false);
  title = input<string>();
  message = input<string>();
}
