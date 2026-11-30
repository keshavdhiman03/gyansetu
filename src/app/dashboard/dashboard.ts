import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar';
import { FooterComponent } from '../shared/footer/footer';

interface SessionItem {
  id: string;
  subject: string;
  topic: string;
  teacher: string;
  mode: string;
  time: string;
  status: 'Confirmed' | 'Upcoming' | 'Completed';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  studentName = signal('Learner');
  activeTab = signal<'upcoming' | 'completed'>('upcoming');

  sessions: SessionItem[] = [
    {
      id: 's1',
      subject: 'Physics',
      topic: 'Light: Reflection & Refraction',
      teacher: 'Rohit Kulkarni',
      mode: 'Live 1:1',
      time: 'Today, 5:30 PM',
      status: 'Confirmed',
    },
    {
      id: 's2',
      subject: 'Mathematics',
      topic: 'Quadratic Equations Practice',
      teacher: 'Priya Nair',
      mode: 'Small Group',
      time: 'Tomorrow, 6:00 PM',
      status: 'Upcoming',
    },
    {
      id: 's3',
      subject: 'Chemistry',
      topic: 'Chemical Reactions & Equations',
      teacher: 'Ananya Deshmukh',
      mode: 'Live 1:1',
      time: 'Yesterday',
      status: 'Completed',
    },
  ];

  progress = [
    { subject: 'Mathematics', completed: 14, total: 20, percent: 70 },
    { subject: 'Physics', completed: 9, total: 15, percent: 60 },
    { subject: 'Chemistry', completed: 12, total: 16, percent: 75 },
  ];
}
