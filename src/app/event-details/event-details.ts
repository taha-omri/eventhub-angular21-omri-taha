import { Component, computed, input, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  private router = inject(Router);
  private eventService = inject(EventService);
  // même nom que :id dans la route -> rempli automatiquement (withComponentInputBinding)
  // un paramètre d'URL arrive toujours sous forme de texte
  id = input<string>();

  // on cherche l'événement correspondant ; undefined si l'id n'existe pas
  event = computed(() => this.eventService.getEventById(Number(this.id())));

  retour() {
    this.router.navigate(['/events']);
  }
}
