import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Ce composant est chargé à la demande (loadComponent dans app.routes.ts)
@Component({
  selector: 'app-about',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
