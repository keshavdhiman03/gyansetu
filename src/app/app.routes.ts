import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { Home } from './home/home';
import { AboutComponent } from './about/about';
import { TeamComponent } from './team/team';
import { ContactComponent } from './contact/contact';
import { Courses } from './courses/courses';
import { ServiceLiveComponent } from './services/service-live/service-live';
import { ServiceRecordedComponent } from './services/service-recorded/service-recorded';
import { ServiceHomeTuitionComponent } from './services/service-home-tuition/service-home-tuition';
import { ServiceDoubtHelpComponent } from './services/service-doubt-help/service-doubt-help';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'courses', component: Courses },
  { path: 'about', component: AboutComponent },
  { path: 'team', component: TeamComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'services/live-classes', component: ServiceLiveComponent },
  { path: 'services/recorded-library', component: ServiceRecordedComponent },
  { path: 'services/home-tuition', component: ServiceHomeTuitionComponent },
  { path: 'services/doubt-help', component: ServiceDoubtHelpComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent }
];
