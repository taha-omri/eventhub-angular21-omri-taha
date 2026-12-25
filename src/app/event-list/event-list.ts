import { Component, computed, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EVENTS } from '../data/events.data';
import { EventItem } from '../models/event.model';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal<EventItem[]>(EVENTS);

  // ids des événements mis en favori
  favorites = signal<number[]>([]);
  favoritesCount = computed(() => this.favorites().length);
  freeCount = computed(() => this.events().filter((e) => e.price === 0).length);

  // filtre : une catégorie, 'Tous' ou 'Favoris'
  categories = ['Tous', 'Atelier', 'Conférence', 'Rencontre', 'Compétition', 'Favoris'];
  selectedCategory = signal('Tous');

  // la liste affichée se recalcule toute seule quand le filtre ou les favoris changent
  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'Tous') {
      return this.events();
    }
    if (category === 'Favoris') {
      return this.events().filter((e) => this.favorites().includes(e.id));
    }
    return this.events().filter((e) => e.category === category);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  isFavorite(id: number) {
    return this.favorites().includes(id);
  }

  // appelée quand une carte émet favoriteToggled
  toggleFavorite(id: number) {
    this.favorites.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }
}
