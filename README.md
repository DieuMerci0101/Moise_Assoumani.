# Portfolio — Moïse Assoumani

Portfolio personnel de **Moïse Assoumani**, titulaire d'une licence en Management des Projets Numériques à l'ESCEN (Lomé, Togo).

## Ouvrir le site

Double-cliquez sur `index.html`. Tout fonctionne en local, sans installation.

- **Portfolio** : `index.html`
- **CV imprimable** : `cv.html`
- **PDF du CV** : `assets/CV-Moise-ASSOUMANI.pdf`

## Contenu

- Une page avec un en-tête fixe : monogramme « M », liens de navigation, **bouton thème clair/sombre**, **sélecteur de langue** (Français / English / Ewe) et bouton contact. Menu déroulant sur mobile.
- Un portrait **sans cadre**, isolé sur le fond : léger flottement, inclinaison 3D qui suit le curseur et bulle de bienvenue au clic (désactivé si l'utilisateur préfère réduire les animations).
- Des animations fluides et discrètes : entrée du hero, apparitions au défilement, cascade des cartes, ligne de parcours qui se dessine, micro-interactions au survol et menus animés. Tout est neutralisé si `prefers-reduced-motion` est actif.
- Les sections : accueil, expériences, parcours/formation, compétences, contact.
- **Un seul bouton pour télécharger le CV** (dans la section Compétences).
- La page `cv.html` permet d'imprimer ou d'enregistrer le CV en PDF (une page A4).
- Thème et langue sont mémorisés dans le navigateur (`localStorage`) et appliqués dès le chargement, sans flash.

## Modifier

- **Textes** : dans `index.html` et `cv.html`.
- **Traductions** : `js/i18n.js` contient les versions anglaise et éwé ; le français reste la source dans `index.html`.
- **Couleurs** : variables en haut de `css/style.css` (`:root` pour le sombre, `:root[data-theme="light"]` pour le clair).
- **Photo** : le portrait du site utilise les fichiers `assets/moise-cutout*.webp` / `.png` (détourage transparent) ; le CV utilise `assets/moise.jpg` et les fichiers `moise-*.webp`.
- **Logo / favicon** : `assets/favicon.svg` et le SVG du monogramme dans l'en-tête de `index.html`.
- **Polices** : Plus Jakarta Sans (et Fraunces pour le CV), auto-hébergées dans `assets/fonts/`.

## Mise en ligne

Déposez le dossier tel quel sur Netlify, Vercel ou GitHub Pages.
