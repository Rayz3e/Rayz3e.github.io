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
| Vidéos longues | `longs` (`youtubeId` = code après `v=` dans le lien YouTube) |
| Shorts | `shorts` (`src` = fichier dans `assets/shorts/`, ou `youtubeId`) |
| Avis | `testimonials` (`image` = capture dans `assets/avis/`, ou `text`) |
| Bouton « Voir toutes les vidéos » | `allVideosUrl` |

Un champ vide `''` est simplement ignoré : la carte Discord, la carte e-mail et la section Avis
ne s'affichent que lorsqu'elles sont remplies.

À compléter aussi : `mentions-legales.html` (nom, statut, e-mail).

## Structure

- `index.html` : la page
- `css/style.css` : le design (téléphone d'abord, puis tablette ≥ 768 px et ordinateur ≥ 1024 px)
- `js/main.js` : carrousels, onglets, services qui défilent, copie, formulaire
- `assets/` : logo, favicon, vidéos et captures
