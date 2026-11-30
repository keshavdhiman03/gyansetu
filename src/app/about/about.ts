import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar';
import { FooterComponent } from '../shared/footer/footer';
import { BreadcrumbComponent } from '../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent, BreadcrumbComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent implements OnInit {
  statRating = signal(0);
  statSessions = signal(0);
  statSatisfaction = signal(0);
  private countersStarted = false;

  teamPreview = [
    { name: 'Keshav Dhiman', role: 'Founder & CEO' },
    { name: 'Priya Sharma', role: 'Head of Academics' },
    { name: 'Rahul Verma', role: 'Tech Lead' },
    { name: 'Anjali Singh', role: 'Student Relations' },
  ];

  ngOnInit() {
    setTimeout(() => {
      if (!this.countersStarted) {
        this.countersStarted = true;
        this.animateCounters();
      }
    }, 400);
  }

  animateCounters() {
    this.animateCount(this.statRating, 0, 48, 60, 1);
    this.animateCount(this.statSessions, 0, 1200, 40, 0);
    this.animateCount(this.statSatisfaction, 0, 96, 30, 0);
  }

  animateCount(sig: ReturnType<typeof signal<number>>, from: number, to: number, duration: number, decimals: number) {
    const steps = 60;
    const step = (to - from) / steps;
    let current = from;
    let count = 0;
    const interval = setInterval(() => {
      current += step;
      count++;
      sig.set(parseFloat(current.toFixed(decimals)));
      if (count >= steps) { sig.set(to); clearInterval(interval); }
    }, duration);
  }
}
