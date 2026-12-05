# Projet 1 — Recherche de chemin

Projet du cours de Développement mobile (HEIG-VD).

Un terrain en forme de cavernes est généré par un automate cellulaire (B678/S345678).
Un personnage s'y déplace jusqu'à la destination choisie au clic ou au toucher, en suivant
un chemin calculé par parcours en largeur (BFS) et animé avec des tweens et `lerp`.

## Lancer le projet

```sh
php -S 127.0.0.1:8080
```

Puis ouvrir http://127.0.0.1:8080.

## Structure

| Fichier | Rôle |
|---|---|
| `index.js` | Point d'entrée : création des objets, clic, boucle MainLoop |
| `AutomatonWithPathfinding` | Génération du terrain, voisins accessibles, BFS et `flowMap` |
| `PathFollower` | Animation du personnage le long du chemin |
| `CellConverter` | Conversions cellule ↔ position en pixels |
| `TerrainRenderer` / `ImageTerrainRenderer` | Dessin du terrain et de la destination |
| `Circle` / `Sprite` | Dessin du personnage |
| `ThemeController` | Bouton de changement de thème |

## Personnalisation

Un bouton permet de passer au **mode The Last of Us** : Ellie remplace le cercle, Joel
marque la destination et les murs sont peuplés de clickers.

## Crédits

- `Automaton`, `Matrix2D`, `Circle`, `Vector2D` et `Tweens` : fournis dans le cadre du cours.
- [MainLoop.js](https://github.com/IceCreamYou/MainLoop.js) d'Isaac Sukin (MIT).
- Images *The Last of Us* © Naughty Dog / Sony Interactive Entertainment, utilisées dans un cadre scolaire.
