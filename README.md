# EventHub : catalogue d'événements

Mini-projet du module **Application Côté Client (Angular 21)**, ESPRIT.
Réalisé par **Taha Omri**, classe 4DASI4.

EventHub est une petite application qui présente les activités d'une association étudiante : ateliers, conférences, rencontres et compétitions. On peut parcourir la liste, filtrer par catégorie, ouvrir le détail d'un événement et garder ses favoris de côté.

Tout se passe côté client : les événements sont écrits dans le code TypeScript, sans API, base de données ni authentification.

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
├── app.ts / app.html        composant racine : Header + <router-outlet>
├── app.routes.ts            table des routes
├── app.config.ts            provideRouter(routes, withComponentInputBinding())
├── models/event.model.ts    interface EventItem
├── data/events.data.ts      les 6 événements
├── header/                  Header
├── event-list/              EventList
├── event-card/              EventCard
├── event-details/           EventDetails
├── about/                   About (chargé en lazy loading)
└── not-found/               NotFound
```

| Composant | Rôle |
| --- | --- |
| **Header** | Affiche le nom de l'application et le menu. `routerLinkActive` met en évidence la page en cours. |
| **EventList** | Page `/events`. Garde la liste, les favoris et la catégorie choisie dans des Signals, et affiche une carte par événement avec `@for`. |
| **EventCard** | Carte d'un événement, reçu par `input()`. Le bouton favori prévient le parent par `output()`, et un lien mène au détail. |
| **EventDetails** | Page `/events/:id`. Récupère l'id de l'URL avec `input()` et affiche l'événement, ou un message s'il n'existe pas. |
| **About** | Page `/about` de présentation, chargée seulement à la première visite (`loadComponent`). |
| **NotFound** | Page 404, affichée pour toute URL inconnue (route `**`). |

Les événements sont dans `data/events.data.ts` plutôt que directement dans EventList, pour que EventList et EventDetails lisent exactement le même tableau. EventList les place ensuite dans un Signal.

## Fonctionnalités réalisées

- **Liste** de 6 événements (4 catégories, 2 gratuits) avec `@for (...; track event.id)` et `@empty` (« Aucun événement disponible »).
- **Cartes** : interpolation, `[src]`, pipes `uppercase`, `date: 'dd/MM/yyyy'` et `currency: 'TND'`. Affichage « Gratuit » avec `@if/@else` quand le prix est 0.
- **Favoris** : `output()` de la carte, puis `update()` dans EventList. Compteur calculé avec `computed()`, bouton dans un état différent avec `[class.active]` et `@if/@else`.
- **Filtre** : Tous, Atelier, Conférence, Rencontre, Compétition ou Favoris, mémorisé dans un Signal (`set()`). La liste filtrée est un `computed()`.
- **Routage** : `''` redirige vers `/events`, puis `/events`, `/events/:id`, `/about` et `**`. `<router-outlet>` dans le composant racine, `routerLink` et `routerLinkActive` dans le menu, `[routerLink]="['/events', event().id]"` dans chaque carte.
- **Détail** : id récupéré avec `input()` grâce à `withComponentInputBinding()`, et message « Événement introuvable » pour un id inexistant.
- **Lazy loading** : `About` chargé avec `loadComponent()`. Le build produit un fichier séparé `about`, téléchargé seulement à la première navigation vers `/about` (visible dans l'onglet Network).
- **Mise en page** : header collant, bandeau d'accueil avec compteurs (événements, gratuits, favoris), cartes en grille responsive, utilisable sur ordinateur et sur téléphone. Palette rouge et gris foncé, polices Inter (texte) et Oswald (titres et étiquettes, via `@fontsource`).

## Tests manuels

| Cas testé | Résultat |
| --- | --- |
| Affichage initial (6 cartes, redirection vers `/events`) | OK |
| Filtre par catégorie (Conférence : 2 cartes) | OK |
| Liste vide (filtre Favoris sans favori : message `@empty`) | OK |
| Ajout et retrait des favoris (compteur et état du bouton) | OK |
| Navigation vers un détail (`/events/3`) | OK |
| Identifiant inexistant (`/events/99` : message « introuvable ») | OK |
| Lien actif dans le menu | OK |
| URL inconnue (page 404) | OK |
| Chargement différé de `/about` | OK |
| Affichage sur téléphone (sans défilement horizontal) | OK |

## Captures d'écran

**Liste des événements**

![Liste des événements](docs/screenshots/01-liste.png)

**Filtre Favoris**

![Filtre favoris](docs/screenshots/02-filtre-favoris.png)

**Détail d'un événement**

![Détail](docs/screenshots/03-detail.png)

**Sur téléphone**

![Mobile](docs/screenshots/04-mobile.png)
