import { Component, signal } from '@angular/core';
import { ContactPage } from './features/contact-form/pages/contact-page/contact-page';

@Component({
  selector: 'app-root',
  imports: [ContactPage],
  template: `<app-contact-page /> `,
  styles: [],
})
export class App {}
