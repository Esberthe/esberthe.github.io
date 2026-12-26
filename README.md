# Site d’Esberthe Elisée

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

Copie `_work/_modele-adobe-portfolio.md` et suis les étapes écrites dedans. Les lignes qui finissent par `_fr` (`title_fr`, `summary_fr`, `description_fr`) sont la version française du projet.

## Ajouter un design

1. Dépose l'image dans `assets/img/work` (« Add file », puis « Upload files »). Évite les espaces et les accents dans le nom.
2. Ouvre `_work/designs.md`, clique sur le crayon et ajoute une ligne juste sous `gallery:`, avec deux espaces au début :

```
  - { src: /assets/img/work/mon-design.jpg, alt: "Ce que montre l'image" }
```

3. Clique sur « Commit changes ». Les 10 premiers designs de la liste apparaissent aussi à l'accueil.

## Ajouter une année à Break the Bubble

1. Dépose les affiches dans `assets/img/work`.
2. Ouvre `_work/break-the-bubble.md` et ajoute les lignes juste sous `gallery:`, au-dessus de 2025. Mets `year:` seulement sur la première affiche de l'année, c'est ce qui affiche le titre :

```
  - { year: 2026, src: /assets/img/work/bubble-2026-01.jpg, alt: "Titre de l'affiche", caption: Day 1 }
  - { src: /assets/img/work/bubble-2026-02.jpg, alt: "Titre de l'affiche", caption: Day 2 }
```

## Changer un texte de l'accueil

L'accueil est en français et en anglais. Chaque texte est dans `index.html` (et `_includes/contact.html` pour le bas de page), sous cette forme :

```
{% include t.html en="See the campaign" fr="Voir la campagne" %}
```

Change les deux versions. N'utilise pas de guillemets droits `"` à l'intérieur du texte.

La grande phrase de l'entrée est tout en haut de `index.html`, en anglais puis en français. Un mot entre `<b class="orange">` et `</b>` est en gras et surligné en couleur (choix : `orange`, `pink`, `lilac`).

Pour présenter l'année, ajoute sous `year:` un petit texte `intro: |` en anglais et `intro_fr: |` en français (regarde 2025 comme modèle).

## Ajouter le texte d'une affiche

Dans `_work/break-the-bubble.md`, sous l'affiche, ajoute `text: |` puis ton texte, avec six espaces au début de chaque ligne (regarde Day 1 comme modèle). Il apparaît sous « Read the text ». Pour la version française, ajoute de la même façon `text_fr: |` en dessous.

## Statistiques de visites (Google)

Dans `_config.yml`, colle l'identifiant `GTM-…` après `google_tag_manager:` et la valeur de la balise Search Console après `google_site_verification:`. Google Analytics se règle dans Tag Manager. La bannière de consentement, la page Confidentialité et le lien « Choix des témoins » apparaissent dès que l'identifiant est là. Rien n'est chargé avant que le visiteur accepte. Tag Manager ne doit contenir que des balises Google Analytics : la publicité est toujours refusée par le site.

## Voir le site sur son ordinateur

```
bundle install
bundle exec jekyll serve
```
