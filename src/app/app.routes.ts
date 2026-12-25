import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // URL vide -> on arrive directement sur la liste
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList },
  // route paramétrée : /events/1, /events/2...
  { path: 'events/:id', component: EventDetails },
  // lazy loading : About n'est téléchargé qu'à la première visite de /about
  { path: 'about', loadComponent: () => import('./about/about').then((m) => m.About) },
  // toujours en dernier : toute autre URL
  { path: '**', component: NotFound },
];
