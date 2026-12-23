# esberthe.com

Le site d'Esberthe Elisée : portfolio, poèmes et histoires. Il est fait avec Jekyll et GitHub Pages le construit tout seul.

## Ajouter un texte

Sur GitHub, ouvre le dossier `_posts`, puis « Add file » et « Create new file ». Nomme le fichier `AAAA-MM-JJ-titre-du-texte.md` et colle ceci :

```
---
title: "Titre du texte"
date: 2026-12-20
lang: [fr]
image: /assets/img/writing/mon-image.jpg
---
Première ligne du poème
Deuxième ligne du poème

Nouvelle strophe
```

- `lang` : fr, ht ou en. Pour plusieurs langues : `[fr, en]`.
- `image` est facultatif. Dépose d'abord l'image dans `assets/img/writing`, ou enlève la ligne.
- Avec une date dans le futur, le texte n'apparaît pas encore.

Clique sur « Commit changes ». Le texte apparaît après la reconstruction du site.

## Ajouter un projet

Copie `_work/_modele-adobe-portfolio.md` et suis les étapes écrites dedans.

## Voir le site sur son ordinateur

```
bundle install
bundle exec jekyll serve
```
