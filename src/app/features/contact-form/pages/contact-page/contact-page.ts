import { Component } from '@angular/core';
import { ContactForm } from '../../components/contact-form/contact-form';

@Component({
  selector: 'app-contact-page',
  imports: [ContactForm],
  template: `<div class="min-h-screen font-karla bg-green-200 p-8 ps-4 pe-4">
    <app-contact-form />
    <div class="text-center mt-4">
      Challenge by
      <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" class="text-green-600"
        >Frontend Mentor</a
      >. Coded by
      <a
        href="https://www.frontendmentor.io/profile/IsaiasVillegas"
        target="_blank"
        class="text-green-600"
        >@IsaiasVillegas</a
      >.
    </div>
  </div> `,
  styles: ``,
})
export class ContactPage {}
