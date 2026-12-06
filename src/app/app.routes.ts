import { Routes } from '@angular/router';
import { Home } from './routing/home/home';
import { About } from './routing/about/about';
import { Jobs } from './routing/jobs/jobs';
import { Contact } from './routing/contact/contact';
import { Auth } from './auth/auth';
import { Errorpg } from './errorpg/errorpg';
import { JobsOpening } from './jobs-opening/jobs-opening';

export const routes: Routes = [
 
{
    path: '',
    component: Home,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'jobs',
    component: Jobs,
  },  {
    path: 'jobs_opening/:id',
    component: JobsOpening,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: '**',
    component: Errorpg,
  }
];
