import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { FooterComponent } from '../../shared/footer/footer';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-service-doubt-help',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent, BreadcrumbComponent],
  templateUrl: './service-doubt-help.html',
  styleUrl: '../service-live/service-live.css',
})
export class ServiceDoubtHelpComponent {}
