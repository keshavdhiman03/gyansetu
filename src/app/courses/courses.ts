import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar';
import { BreadcrumbComponent } from '../shared/breadcrumb/breadcrumb';
import { FooterComponent } from '../shared/footer/footer';

interface CourseItem {
  id: string;
  title: string;
  subject: string;
  classRange: string;
  levelGroup: 'Primary (1–5)' | 'Middle (6–8)' | 'Secondary (9–10)' | 'Senior Secondary (11–12)';
  mode: 'Live 1:1' | 'Small Group' | 'Recorded Library' | 'Home Tuition';
  price: string;
  teacher: string;
  rating: string;
  description: string;
}

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [FormsModule, RouterLink, NavbarComponent, BreadcrumbComponent, FooterComponent],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  searchQuery = signal('');
  selectedLevel = signal('All');
  selectedMode = signal('All');
  enrolledCourseId = signal<string | null>(null);

  levels = ['All', 'Primary (1–5)', 'Middle (6–8)', 'Secondary (9–10)', 'Senior Secondary (11–12)'];
  modes = ['All', 'Live 1:1', 'Small Group', 'Recorded Library', 'Home Tuition'];

  courses: CourseItem[] = [
    {
      id: 'math-10',
      title: 'Class 10 Board Mathematics Mastery',
      subject: 'Mathematics',
      classRange: 'Class 10 • CBSE / ICSE',
      levelGroup: 'Secondary (9–10)',
      mode: 'Live 1:1',
      price: '₹249 / session',
      teacher: 'Priya Nair',
      rating: '4.9 ★',
      description: 'Complete NCERT + exemplar problem solving, trigonometry, coordinate geometry, and weekly mock tests.',
    },
    {
      id: 'phy-12',
      title: 'Class 12 Physics: Electromagnetism & Optics',
      subject: 'Physics',
      classRange: 'Class 12 • Science',
      levelGroup: 'Senior Secondary (11–12)',
      mode: 'Small Group',
      price: '₹199 / session',
      teacher: 'Rohit Kulkarni',
      rating: '4.8 ★',
      description: 'Concept-first derivations, numerical drills, and board + JEE foundation practice.',
    },
    {
      id: 'sci-8',
      title: 'Foundation Science & Curiosity Lab',
      subject: 'Science',
      classRange: 'Classes 6–8',
      levelGroup: 'Middle (6–8)',
      mode: 'Recorded Library',
      price: '₹99 / month',
      teacher: 'Ananya Deshmukh',
      rating: '4.9 ★',
      description: 'Visual explanations of Physics, Chemistry, and Biology chapters with downloadable revision sheets.',
    },
    {
      id: 'eng-5',
      title: 'English Reading, Grammar & Expression',
      subject: 'English',
      classRange: 'Classes 1–5',
      levelGroup: 'Primary (1–5)',
      mode: 'Live 1:1',
      price: '₹179 / session',
      teacher: 'Meera Joshi',
      rating: '4.8 ★',
      description: 'Interactive storytelling, phonics, grammar foundations, and confident speaking practice.',
    },
    {
      id: 'acc-11',
      title: 'Accountancy & Business Studies Core',
      subject: 'Commerce',
      classRange: 'Classes 11–12 • Commerce',
      levelGroup: 'Senior Secondary (11–12)',
      mode: 'Home Tuition',
      price: 'Custom local plan',
      teacher: 'Vikram Mehta',
      rating: '4.7 ★',
      description: 'Ledger balancing, financial statements, and case-study frameworks taught at your home.',
    },
    {
      id: 'cs-10',
      title: 'Python & Computer Applications',
      subject: 'Computer Science',
      classRange: 'Classes 9–12',
      levelGroup: 'Secondary (9–10)',
      mode: 'Small Group',
      price: '₹219 / session',
      teacher: 'Karan Malhotra',
      rating: '4.9 ★',
      description: 'Hands-on coding, SQL queries, and board practical exam preparation.',
    },
  ];

  filteredCourses = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const lvl = this.selectedLevel();
    const mode = this.selectedMode();
    return this.courses.filter(c => {
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.teacher.toLowerCase().includes(q);
      const matchesLevel = lvl === 'All' || c.levelGroup === lvl;
      const matchesMode = mode === 'All' || c.mode === mode;
      return matchesQuery && matchesLevel && matchesMode;
    });
  });

  enroll(id: string) {
    this.enrolledCourseId.set(id);
  }

  resetFilters() {
    this.searchQuery.set('');
    this.selectedLevel.set('All');
    this.selectedMode.set('All');
  }
}
