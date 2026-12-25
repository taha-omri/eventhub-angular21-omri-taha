import { EventItem } from '../models/event.model';

// Les données sont écrites directement dans le code (pas d'API demandée).
// Le tableau est dans un fichier à part pour que EventList et EventDetails
// lisent exactement les mêmes événements.
export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-15',
    place: 'Campus Ghazela, salle B12',
    price: 0,
    imageUrl: 'images/typescript.svg',
    description:
      'Découverte de TypeScript pas à pas : types, interfaces et classes. Apportez votre ordinateur, on code ensemble.',
  },
  {
    id: 2,
    title: 'Premiers pas avec Angular 21',
    category: 'Atelier',
    date: '2027-01-22',
    place: 'Campus Ghazela, salle B12',
    price: 10,
    imageUrl: 'images/angular.svg',
    description:
      'Créer son premier projet standalone, comprendre les composants et les Signals, puis afficher une liste avec @for.',
  },
  {
    id: 3,
    title: "L'IA au quotidien",
    category: 'Conférence',
    date: '2027-02-05',
    place: 'Amphi A',
    price: 0,
    imageUrl: 'images/ia.svg',
    description:
      "Une conférence ouverte à tous pour comprendre ce que l'intelligence artificielle fait déjà dans nos applications.",
  },
  {
    id: 4,
    title: 'Cybersécurité : les bons réflexes',
    category: 'Conférence',
    date: '2027-02-12',
    place: 'Amphi B',
    price: 5,
    imageUrl: 'images/cyber.svg',
    description:
      'Mots de passe, hameçonnage, mises à jour : les gestes simples qui protègent vos comptes et vos projets.',
  },
  {
    id: 5,
    title: 'Café des développeurs',
    category: 'Rencontre',
    date: '2027-02-19',
    place: 'Cafétéria du bloc E',
    price: 3,
    imageUrl: 'images/rencontre.svg',
    description:
      'Un moment détendu pour échanger avec des étudiants des autres classes et des anciens qui travaillent déjà.',
  },
  {
    id: 6,
    title: 'Hackathon 24h',
    category: 'Compétition',
    date: '2027-03-06',
    place: 'Hall principal',
    price: 15,
    imageUrl: 'images/hackathon.svg',
    description:
      "Par équipes de quatre, imaginez et développez une application en 24 heures. Repas compris et prix pour l'équipe gagnante.",
  },
];
