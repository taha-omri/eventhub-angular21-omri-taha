# EventHub : catalogue d'événements

Mini-projet du module **Application Côté Client (Angular 21)**, ESPRIT.
Réalisé par **Taha Omri**, classe 4DASI4.

EventHub présente les activités d'une association étudiante : ateliers, conférences, sport, rencontres et compétitions. On peut parcourir la liste, filtrer par catégorie, ouvrir le détail d'un événement, garder ses favoris de côté, **ajouter un événement avec un formulaire validé et le supprimer**.

Tout se passe côté client : aucune API, base de données ni authentification. Les données sont gardées en mémoire par un service Angular et reviennent à leur état de départ quand on recharge la page.

- **Partie 1** : liste, cartes, favoris, filtre, routage, page détail, lazy loading.
- **Partie 2** : formulaire réactif de création (`/events/add`) et service `EventService` qui centralise les données avec des Signals.

## Versions utilisées

| Outil | Version |
| --- | --- |
| Angular (core) | 21.2 |
| Angular CLI | 21.2 |
| TypeScript | 5.9 |
| Node.js | 22 ou plus récent |
| Polices | @fontsource/inter, @fontsource/oswald |

## Installation et lancement

```bash
git clone https://github.com/taha-omri/eventhub-angular21-omri-taha.git
cd eventhub-angular21-omri-taha
npm install
ng serve
```

Ouvrir ensuite `http://localhost:4200/` : l'application redirige automatiquement vers `/events`.

## Structure des composants

```
src/app/
├── app.ts / app.html           composant racine : Header + <router-outlet>
├── app.routes.ts               table des routes
├── app.config.ts               provideRouter(routes, withComponentInputBinding())
├── models/event.model.ts       interface EventItem
├── services/event.service.ts   EventService : les 6 événements de départ + l'état partagé
├── header/                     Header
├── event-list/                 EventList
├── event-card/                 EventCard
├── event-details/              EventDetails (lazy loading)
├── event-form/                 EventForm (formulaire réactif)
├── about/                      About (lazy loading) + routes enfants equipe/ et contact/
└── not-found/                  NotFound
```

| Composant / service | Rôle |
| --- | --- |
| **EventService** | Fourni à la racine (`@Injectable({ providedIn: 'root' })`) : une seule instance, source unique des données. Garde `_events` et `_favorites` dans des Signals privés, exposés en lecture seule avec `asReadonly()`. |
| **Header** | Nom de l'application et menu (Événements, Ajouter un événement, À propos). `routerLinkActive` met en évidence la page en cours. |
| **EventList** | Page `/events`. Lit les événements et les compteurs dans le service, gère le filtre par catégorie, et affiche une carte par événement avec `@for`. |
| **EventCard** | Carte d'un événement, reçu par `input()`. Les boutons favori et « Supprimer » préviennent le parent par `output()`. |
| **EventDetails** | Page `/events/:id`. Récupère l'id de l'URL avec `input()` et demande l'événement au service. Bouton retour qui navigue avec le service `Router`. |
| **EventForm** | Page `/events/add`. Formulaire réactif de création, avec validation, valeur et statut affichés en direct. |
| **About** | Page `/about`, chargée à la demande. Deux routes enfants (`/about/equipe`, `/about/contact`) s'affichent dans son propre `<router-outlet>`. |
| **NotFound** | Page 404, affichée pour toute URL inconnue (route `**`). |

## Fonctionnalités : Partie 1

- **Liste** avec `@for (...; track event.id)` et `@empty` (« Aucun événement disponible »).
- **Cartes** : interpolation, `[src]`, pipes `uppercase`, `date: 'dd/MM/yyyy'` et `currency: 'TND'`. « Gratuit » avec `@if/@else` quand le prix est 0.
- **Favoris** : `output()` de la carte vers la liste, bouton dans un état différent avec `[class.active]`.
- **Filtre** : Tous, une catégorie ou Favoris, mémorisé dans un Signal (`set()`). La liste filtrée est un `computed()`.
- **Routage** : `''` redirige vers `/events`, puis `/events`, `/events/add`, `/events/:id`, `/about` et `**`.
- **Lazy loading** : `About` et `EventDetails` chargés avec `loadComponent()`, seulement à la première visite de leur page (visible dans l'onglet Network).

## Fonctionnalités : Partie 2

### Formulaire réactif (`EventForm`, route `/events/add`)
- `FormGroup` `eventForm` créé avec `FormBuilder` (`inject(FormBuilder)`), relié au template par `[formGroup]` et `formControlName` (`ReactiveFormsModule`).

| Champ | Type | Validation |
| --- | --- | --- |
| title | text | `required`, `minLength(5)`, `maxLength(50)` |
| category | select | `required` (Atelier, Conférence ou Sport) |
| date | date | `required` |
| place | text | `required`, `minLength(3)` |
| price | number | `required`, `min(0)` |
| imageUrl | text | facultatif (image par défaut sinon) |
| description | textarea | `required`, `minLength(20)` |

- Un message d'erreur adapté à chaque erreur s'affiche quand un champ invalide a été touché. Le bouton d'envoi est désactivé tant que le formulaire est invalide.
- `formValue` et `formStatus` sont créés avec `toSignal()` à partir de `valueChanges` et `statusChanges`, et affichés en direct à côté du formulaire (JSON et statut `VALID` / `INVALID`).
- `addEvent()` vérifie le formulaire, envoie les valeurs au service, réinitialise le formulaire et navigue vers `/events`.
- La route `/events/add` est déclarée **avant** `/events/:id`, pour que « add » ne soit pas pris pour un identifiant.

### Service et état partagé (`EventService`)
- Signals privés `_events` et `_favorites`, exposés en lecture seule avec `asReadonly()` : les composants lisent, seul le service modifie.
- Compteurs `computed()` : `eventCount`, `favoriteCount`, `freeEventCount`, affichés dans le bandeau de la liste.
- Méthodes : `getEventById(id)`, `addEvent(event)` (l'événement arrive sans id, le service attribue un id unique), `deleteEvent(id)` (retire aussi l'id des favoris), `toggleFavorite(id)`. Toutes les modifications passent par `set()` ou `update()`.
- Bouton « Supprimer » sur chaque carte, avec une demande de confirmation. La liste, les compteurs et les favoris se mettent à jour automatiquement, sur toutes les pages.

Le modèle s'appelle `EventItem` et non `Event`, pour ne pas le confondre avec le type `Event` du navigateur.

## Tests manuels

| Cas testé | Résultat |
| --- | --- |
| Affichage initial (6 cartes, redirection vers `/events`) | OK |
| Filtre par catégorie (Conférence : 2 cartes) | OK |
| Liste vide (filtre Favoris sans favori : message `@empty`) | OK |
| Ajout et retrait des favoris (compteur et état du bouton) | OK |
| Navigation vers un détail, et retour par le bouton | OK |
| Identifiant inexistant (`/events/99` : message « introuvable ») | OK |
| Lien actif dans le menu | OK |
| URL inconnue (page 404) | OK |
| Chargement différé de `/about` et du détail | OK |
| Routes enfants `/about/equipe` et `/about/contact` | OK |
| Formulaire vide : bouton désactivé, statut `INVALID` | OK |
| Titre trop court (« Abc ») : message « au moins 5 caractères » | OK |
| Prix négatif (-5) : message « ne peut pas être négatif » | OK |
| Événement valide : statut `VALID`, ajout et affichage immédiat dans la liste | OK |
| Compteurs mis à jour après ajout (7 événements, 3 gratuits) | OK |
| Suppression : liste et compteurs mis à jour | OK |
| Favoris après suppression : l'id supprimé est retiré des favoris | OK |
| Affichage sur téléphone (liste et formulaire, sans défilement horizontal) | OK |

## Captures d'écran

**Liste des événements, avec un événement ajouté et deux favoris**

![Liste des événements](docs/screenshots/01-liste.png)

**Formulaire : messages d'erreur (titre trop court, prix négatif)**

![Formulaire avec erreurs](docs/screenshots/05-formulaire-erreurs.png)

**Formulaire valide, avec la valeur et le statut en direct**

![Formulaire valide](docs/screenshots/06-formulaire-valide.png)

**Filtre Favoris**

![Filtre favoris](docs/screenshots/02-filtre-favoris.png)

**Détail d'un événement**

![Détail](docs/screenshots/03-detail.png)

**Sur téléphone**

![Mobile](docs/screenshots/04-mobile.png)
