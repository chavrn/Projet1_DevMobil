# Projet 1 — Recherche de chemin

Projet du cours de Développement mobile (HEIG-VD).

Un terrain en forme de cavernes est généré par un automate cellulaire (règle B678/S345678).
Un cercle s'y déplace jusqu'à une destination choisie au clic ou au toucher, en suivant
un chemin calculé par parcours en largeur (BFS) et animé avec des tweens et `lerp`.

## Lancer le projet

Les modules ES ne fonctionnent pas en `file://` : lancer un serveur local à la racine, par exemple

```sh
php -S 127.0.0.1:8080
```

puis ouvrir http://127.0.0.1:8080

## Structure

- `index.html` — page et canvas
- `index.js` — point d'entrée (initialisation et boucle MainLoop)
- `class/` — classes (Automaton, AutomatonWithPathfinding, Circle, Vector2D, Tweens…)
- `lib/` — bibliothèques (mainloop, fonctions mathématiques)
