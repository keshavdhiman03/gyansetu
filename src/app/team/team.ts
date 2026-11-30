import { Component } from '@angular/core';
import { NavbarComponent } from '../shared/navbar/navbar';
import { FooterComponent } from '../shared/footer/footer';
import { BreadcrumbComponent } from '../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, BreadcrumbComponent],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class TeamComponent {
  members = [
    { name: 'Keshav Dhiman', role: 'Founder & CEO', emoji: '🧑‍💼' },
    { name: 'Priya Sharma', role: 'Head of Academics', emoji: '👩‍🎓' },
    { name: 'Rahul Verma', role: 'Tech Lead', emoji: '🧑‍💻' },
    { name: 'Anjali Singh', role: 'Student Relations', emoji: '👩‍🏫' },
    { name: 'Arun Gupta', role: 'Marketing Manager', emoji: '📣' },
    { name: 'Seema Rani', role: 'HR Department', emoji: '👩‍💼' },
    { name: 'Vikas Jain', role: 'Content Writer', emoji: '✍️' },
    { name: 'Neha Kapoor', role: 'Graphic Designer', emoji: '🎨' },
  ];
}
