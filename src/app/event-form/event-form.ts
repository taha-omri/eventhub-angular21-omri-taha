import { Component, computed, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-event-form',
  imports: [ReactiveFormsModule, JsonPipe, RouterLink],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private router = inject(Router);

  categories = ['Atelier', 'Conférence', 'Sport'];

  // chaque champ : [valeur initiale, [validateurs]]
  eventForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],
    category: ['', Validators.required],
    date: ['', Validators.required],
    place: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: [''],
    description: ['', [Validators.required, Validators.minLength(20)]],
  });

  // valeur et statut du formulaire, convertis en Signals
  formValue = toSignal(this.eventForm.valueChanges, { initialValue: this.eventForm.value });
  formStatus = toSignal(this.eventForm.statusChanges, { initialValue: this.eventForm.status });
  isValid = computed(() => this.formStatus() === 'VALID');

  // accès rapide aux champs pour afficher les erreurs
  get title() { return this.eventForm.get('title'); }
  get category() { return this.eventForm.get('category'); }
  get date() { return this.eventForm.get('date'); }
  get place() { return this.eventForm.get('place'); }
  get price() { return this.eventForm.get('price'); }
  get description() { return this.eventForm.get('description'); }

  addEvent() {
    if (this.eventForm.invalid) {
      // affiche toutes les erreurs si l'utilisateur force l'envoi
      this.eventForm.markAllAsTouched();
      return;
    }

    const v = this.eventForm.getRawValue();
    // pas d'id ici : c'est le service qui l'attribue
    this.eventService.addEvent({
      title: v.title ?? '',
      category: v.category ?? '',
      date: v.date ?? '',
      place: v.place ?? '',
      price: Number(v.price),
      imageUrl: v.imageUrl || 'images/default.svg',
      description: v.description ?? '',
    });

    this.eventForm.reset({ price: 0 });
    this.router.navigate(['/events']);
  }
}
