import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../shared/navbar/navbar';
import { FooterComponent } from '../shared/footer/footer';
import { BreadcrumbComponent } from '../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, NavbarComponent, FooterComponent, BreadcrumbComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  form = { name: '', email: '', mobile: '', subject: '', message: '' };
  submitted = signal(false);

  submit(event: Event) {
    event.preventDefault();
    this.submitted.set(true);
  }
}
