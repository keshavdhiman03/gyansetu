import { Component, OnInit, OnDestroy, AfterViewInit, HostListener, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../shared/navbar/navbar';
import { FooterComponent } from '../shared/footer/footer';

interface CategoryDetail {
  id: 'live' | 'recorded' | 'home' | 'doubt';
  label: string;
  tagline: string;
  description: string;
  highlights: string[];
  priceHint: string;
  route: string;
  icon: string;
}

interface MatchedTeacher {
  name: string;
  qualification: string;
  experience: string;
  rating: string;
  availability: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FormsModule, NavbarComponent, FooterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy, AfterViewInit {
  // Hero slider
  slides = [
    {
      label: 'PERSONALIZED ATTENTION',
      heading: 'Prioritize Each and Every Individual Student',
      subtitle: '1:1 and small-batch live classes tailored to Classes 1–12 across CBSE, ICSE & State Boards.',
    },
    {
      label: 'VERIFIED TEACHERS',
      heading: 'Learn with Certified Educators Across India',
      subtitle: 'Every educator is vetted for subject mastery, pedagogy, and clear communication.',
    },
    {
      label: 'AFFORDABLE LEARNING',
      heading: 'Quality Education for Every Budget',
      subtitle: 'Transparent pay-per-session pricing with scholarship support for deserving students.',
    },
    {
      label: 'INSTANT DOUBT HELP',
      heading: 'Get Answers Within Minutes, Anytime',
      subtitle: 'Stuck on homework or exam prep? Connect with a subject expert in under 5 minutes.',
    },
  ];
  currentSlide = signal(0);
  private sliderInterval: ReturnType<typeof setInterval> | null = null;
  private isSliderPaused = false;

  // Animated counters
  statRating = signal(0);
  statSessions = signal(0);
  statSatisfaction = signal(0);
  private countersStarted = false;
  private statsObserver: IntersectionObserver | null = null;

  // Category tabs with full detail panels
  activeCategory = signal<'live' | 'recorded' | 'home' | 'doubt'>('live');
  categories: CategoryDetail[] = [
    {
      id: 'live',
      label: 'Live Classes',
      icon: '👩‍🏫',
      tagline: 'Interactive 1:1 & small group sessions',
      description: 'Learn face-to-face online with verified teachers who adapt to your child’s pace, school syllabus, and exam goals.',
      highlights: [
        'Digital whiteboard & real-time screen sharing',
        'Weekly progress reports for parents',
        'Flexible rescheduling with zero hidden fees',
      ],
      priceHint: 'Starting at ₹199 / session',
      route: '/services/live-classes',
    },
    {
      id: 'recorded',
      label: 'Recorded Library',
      icon: '🎥',
      tagline: 'Curated chapter-wise video lessons',
      description: 'Revise tough concepts anytime with structured, board-aligned video modules, downloadable notes, and practice quizzes.',
      highlights: [
        'Chapter-by-chapter NCERT & reference coverage',
        'Downloadable formula sheets & solved PYQs',
        'Self-paced playback with topic bookmarks',
      ],
      priceHint: 'Starting at ₹99 / month',
      route: '/services/recorded-library',
    },
    {
      id: 'home',
      label: 'Home Tuition',
      icon: '🏠',
      tagline: 'Verified local tutors at your doorstep',
      description: 'Prefer offline, in-person guidance? We match you with background-verified educators near your neighborhood.',
      highlights: [
        'ID & qualification verified local teachers',
        'Structured study plan & monthly assessments',
        'Direct parent-teacher feedback loop',
      ],
      priceHint: 'Custom local plans',
      route: '/services/home-tuition',
    },
    {
      id: 'doubt',
      label: 'Doubt Help',
      icon: '⚡',
      tagline: 'On-demand problem solving in minutes',
      description: 'Snap a question or type your doubt and get paired with a subject specialist for step-by-step clarity.',
      highlights: [
        'Average match time under 5 minutes',
        'Step-by-step explanations, not just final answers',
        'Available for Maths, Science, English & Commerce',
      ],
      priceHint: 'Pay per doubt or bundle',
      route: '/services/doubt-help',
    },
  ];

  selectedCategoryDetail = computed(() =>
    this.categories.find(c => c.id === this.activeCategory()) ?? this.categories[0]
  );

  // Quick Book state
  quickTopic = '';
  quickMode = 'Live 1:1';
  quickResults = signal<MatchedTeacher[] | null>(null);
  quickSearchedTopic = signal('');

  // Signup Modal state
  modalOpen = signal(false);
  signupRole = signal<'student' | 'teacher'>('student');
  signupSubmitted = signal(false);
  signupMessage = signal('');

  studentForm = { username: '', name: '', email: '', studentClass: '', income: '', password: '' };
  teacherForm = { name: '', email: '', experience: '', qualification: '', subjects: '', password: '' };

  testimonials = [
    {
      quote: 'My daughter jumped from 74% to 92% in Class 10 Science within four months. Her tutor explained every concept patiently.',
      author: 'Sunita Sharma',
      meta: 'Parent of Class 10 Student, Jaipur',
    },
    {
      quote: 'Instant Doubt Help saved me before my board exams. I got step-by-step Physics numerical solutions in minutes.',
      author: 'Aarav Verma',
      meta: 'Class 12 Science Student, Lucknow',
    },
    {
      quote: 'GyanSetu makes teaching rewarding—transparent payouts, respectful students, and zero administrative hassle.',
      author: 'Priya Nair',
      meta: 'Verified Mathematics Educator, Kochi',
    },
  ];

  ngOnInit() {
    this.startSlider();
  }

  ngAfterViewInit() {
    const statsEl = document.getElementById('stats-section');
    if (statsEl && typeof IntersectionObserver !== 'undefined') {
      this.statsObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !this.countersStarted) {
            this.countersStarted = true;
            this.animateCounters();
          }
        },
        { threshold: 0.25 }
      );
      this.statsObserver.observe(statsEl);
    }
  }

  ngOnDestroy() {
    if (this.sliderInterval) clearInterval(this.sliderInterval);
    this.statsObserver?.disconnect();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    if (this.modalOpen()) {
      this.closeSignup();
    }
  }

  startSlider() {
    if (this.sliderInterval) clearInterval(this.sliderInterval);
    this.sliderInterval = setInterval(() => {
      if (!this.isSliderPaused) {
        this.currentSlide.update(v => (v + 1) % this.slides.length);
      }
    }, 4500);
  }

  pauseSlider(paused: boolean) {
    this.isSliderPaused = paused;
  }

  prevSlide() {
    this.currentSlide.update(v => (v - 1 + this.slides.length) % this.slides.length);
    this.startSlider();
  }

  nextSlide() {
    this.currentSlide.update(v => (v + 1) % this.slides.length);
    this.startSlider();
  }

  goToSlide(i: number) {
    this.currentSlide.set(i);
    this.startSlider();
  }

  animateCounters() {
    this.animateCount(this.statRating, 0, 4.8, 30, 1);
    this.animateCount(this.statSessions, 0, 1200, 30, 0);
    this.animateCount(this.statSatisfaction, 0, 96, 30, 0);
  }

  animateCount(sig: ReturnType<typeof signal<number>>, from: number, to: number, duration: number, decimals: number) {
    const steps = 45;
    const step = (to - from) / steps;
    let current = from;
    let count = 0;
    const interval = setInterval(() => {
      current += step;
      count++;
      sig.set(parseFloat(current.toFixed(decimals)));
      if (count >= steps) {
        sig.set(to);
        clearInterval(interval);
      }
    }, duration);
  }

  openSignup(role: 'student' | 'teacher') {
    this.signupRole.set(role);
    this.signupSubmitted.set(false);
    this.signupMessage.set('');
    this.modalOpen.set(true);
  }

  closeSignup() {
    this.modalOpen.set(false);
  }

  switchRole(role: 'student' | 'teacher') {
    this.signupRole.set(role);
    this.signupSubmitted.set(false);
  }

  submitForm(role: 'student' | 'teacher') {
    const name = role === 'student' ? this.studentForm.name : this.teacherForm.name;
    this.signupSubmitted.set(true);
    this.signupMessage.set(
      `Welcome${name ? ', ' + name : ''}! Your ${role} registration request has been received. Our team will reach out shortly.`
    );
  }

  handleQuickBook() {
    const topic = this.quickTopic.trim();
    if (!topic) return;
    this.quickSearchedTopic.set(topic);
    this.quickResults.set([
      {
        name: 'Ananya Deshmukh',
        qualification: 'M.Sc., B.Ed. • Verified',
        experience: '6 yrs experience',
        rating: '4.9 ★',
        availability: 'Today, 5:00 PM',
      },
      {
        name: 'Rohit Kulkarni',
        qualification: 'B.Tech, IIT Roorkee • Verified',
        experience: '4 yrs experience',
        rating: '4.8 ★',
        availability: 'Today, 7:30 PM',
      },
    ]);
  }
}
