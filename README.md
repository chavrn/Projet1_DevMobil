# Projet 1 — Recherche de chemin

Projet du cours de Développement mobile (HEIG-VD).

Un terrain en forme de cavernes est généré par un automate cellulaire (règle B678/S345678).
Un cercle s'y déplace jusqu'à une destination choisie au clic ou au toucher, en suivant
un chemin calculé par parcours en largeur (BFS) et animé avec des tweens et `lerp`.

## Lancer le projet

Ouvrir `index.html` avec un serveur local (ex. extension Live Server, ou `npx serve .`),
les modules ES ne fonctionnant pas en `file://`.

## Structure

- `index.html` — page et canvas
- `js/main.js` — point d'entrée
- `js/class/` — classes (Automaton, AutomatonWithPathfinding, Circle, Vector2D, Tweens…)
