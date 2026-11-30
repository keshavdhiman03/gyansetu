import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {
  themeService = inject(ThemeService);

  @Input() showGetStarted = false;
  @Output() getStartedClick = new EventEmitter<void>();

  mobileNavOpen = signal(false);
  servicesOpen = signal(false);

  toggleNav() {
    this.mobileNavOpen.update(v => !v);
  }

  closeNav() {
    this.mobileNavOpen.set(false);
    this.servicesOpen.set(false);
  }

  toggleServices() {
    this.servicesOpen.update(v => !v);
  }
}
