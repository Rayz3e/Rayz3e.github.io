# Portfolio Rayzee

Site statique (HTML, CSS, JavaScript), publié avec GitHub Pages sur https://rayz3e.github.io.

## Mettre à jour le contenu

Tout se modifie dans **`js/content.js`** :

| Ce que tu veux changer | Champ |
|---|---|
| E-mail pro affiché (bouton Copier) | `email` |
| Pseudo Discord / bouton Ajouter | `discordPseudo`, `discordUserId` |
| Formulaire de contact → Google Sheet + e-mail | `formEndpoint` (voir `outils/GUIDE-google-sheet.md`) |
| Formulaire de secours si `formEndpoint` est vide | `web3formsKey` (clé gratuite sur web3forms.com) |
| Noms du bandeau | `clients` |
| Vidéos (accueil + page « Tous mes montages ») | `videos` : `format` `'long'` ou `'short'`, `src` = extrait dans `assets/videos/`, `poster` = image d'aperçu |
| Avis | `testimonials` (`image` = capture dans `assets/avis/`, ou `text`) |

Un champ vide `''` est simplement ignoré : la carte Discord, la carte e-mail et la section Avis
ne s'affichent que lorsqu'elles sont remplies.

À compléter aussi : `mentions-legales.html` (nom et statut).

## Ajouter une vidéo

Coupe les 3 premières minutes en 720p (ffmpeg), range le `.mp4` et son image `.jpg` dans `assets/videos/`,
puis ajoute une ligne dans `videos`. Un fichier doit rester sous 100 Mo (limite de GitHub).

## Structure

- `index.html` : la page d'accueil
- `videos.html` : tous les montages, longs et Shorts mélangés sur un seul mur
- `css/style.css` : le design (téléphone d'abord, puis tablette ≥ 768 px et ordinateur ≥ 1024 px)
- `js/videos.js` : lecteur + timeline de l'accueil (tirage au hasard) et mur de la page videos.html
- `js/main.js` : menu, bandeau, services qui défilent, copie, formulaire
- `assets/` : logo, favicon, vidéos et captures
