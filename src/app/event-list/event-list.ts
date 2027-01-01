import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  // les données viennent du service, partagé par toutes les pages
  eventService = inject(EventService);

  // filtre : une catégorie, 'Tous' ou 'Favoris'
  categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre', 'Compétition', 'Favoris'];
  selectedCategory = signal('Tous');

  // la liste affichée se recalcule toute seule quand le filtre, la liste ou les favoris changent
  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const events = this.eventService.events();
    if (category === 'Tous') {
      return events;
    }
    if (category === 'Favoris') {
      return events.filter((e) => this.eventService.favorites().includes(e.id));
    }
    return events.filter((e) => e.category === category);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  // appelée quand une carte émet favoriteToggled
  toggleFavorite(id: number) {
    this.eventService.toggleFavorite(id);
  }

  // appelée quand une carte émet deleteRequested
  deleteEvent(id: number) {
    const event = this.eventService.getEventById(id);
    if (event && confirm(`Supprimer « ${event.title} » ?`)) {
      this.eventService.deleteEvent(id);
    }
  }
}
