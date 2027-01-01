import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventItem } from '../models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  // Parent -> enfant : l'événement à afficher et s'il est déjà en favori
  event = input.required<EventItem>();
  isFavorite = input(false);

  // Enfant -> parent : on prévient EventList avec l'id de l'événement cliqué
  favoriteToggled = output<number>();
  deleteRequested = output<number>();

  onToggleFavorite() {
    this.favoriteToggled.emit(this.event().id);
  }

  onDelete() {
    this.deleteRequested.emit(this.event().id);
  }
}
