import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { NotFound } from './not-found/not-found';
import { EventForm } from './event-form/event-form';
import { Contact } from './about/contact/contact';
import { Equipe } from './about/equipe/equipe';

export const routes: Routes = [
  // URL vide -> on arrive directement sur la liste
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList },
  // route fixe AVANT la route paramétrée, sinon « add » serait pris pour un id
  { path: 'events/add', component: EventForm },
  // route paramétrée : /events/1, /events/2...
  {
    path: 'events/:id',
    loadComponent: () => import('./event-details/event-details').then((m) => m.EventDetails),
  },
  // lazy loading : About n'est téléchargé qu'à la première visite de /about
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
    // routes enfants : affichées dans le <router-outlet> de About
    children: [
      { path: 'equipe', component: Equipe },
      { path: 'contact', component: Contact },
    ],
  },
  // toujours en dernier : toute autre URL
  { path: '**', component: NotFound },
];
