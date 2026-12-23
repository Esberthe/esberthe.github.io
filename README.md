# esberthe.com

Le site d'Esberthe Elisée : portfolio, poèmes et histoires. Il est fait avec Jekyll et GitHub Pages le construit tout seul.

## Ajouter un texte

Crée un fichier dans `_posts`, nommé `AAAA-MM-JJ-titre-du-texte.html` :

```
---
title: "Titre du texte"
date: 2027-01-15
lang: [fr]          # fr, ht ou en ; plusieurs langues : [fr, en]
image: /assets/img/writing/mon-image.webp   # facultatif
---
<p>Première ligne<br>
Deuxième ligne</p>
```

## Ajouter un projet

Copie `_work/_modele-adobe-portfolio.md` et suis les étapes écrites dedans.

## Voir le site sur son ordinateur

```
bundle install
bundle exec jekyll serve
```
