import { Component, computed, inject, input } from '@angular/core';
import { ICONS } from './icon.registry';
import { IconName } from './icon.types';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'Icon',
  imports: [],
  template: `
    <svg
      [innerHTML]="svgContent()"
      [class]="styles()"
      width="20"
      height="21"
      fill="none"
      viewBox="0 0 20 21"
    ></svg>
  `,
  styles: ``,
})
export class Icon {
  name = input.required<IconName>();
  styles = input<string>('');

  sanitizer = inject(DomSanitizer);

  svgContent = computed<SafeHtml>(() => {
    const icon = ICONS[this.name()];
    return this.sanitizer.bypassSecurityTrustHtml(icon);
  });
}
