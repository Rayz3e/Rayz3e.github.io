/*
  CONTENU DU SITE — c'est le seul fichier à modifier pour mettre à jour le portfolio.
  Laisse les guillemets ' ' autour des textes. Une ligne vide '' = information pas encore remplie.
*/
window.RAYZEE = {

  // --- Contact ---------------------------------------------------------------
  email: '',                 // ton e-mail pro, ex : 'contact@rayzee.fr'
  discordPseudo: '',         // ton pseudo Discord, ex : 'rayzee'
  discordUserId: '',         // optionnel : ton identifiant Discord (chiffres) pour ouvrir ton profil
  // URL Google Apps Script (…/exec) : demandes rangées dans ton Google Sheet + mail. Prioritaire.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbxDpg60gQPCpP4QdVqdRF415feojK1BIGxc_Nze_5oWJ52v99jTUzxxiH74N_-zroKG/exec',
  // Secours, utilisé seulement si formEndpoint est vide (clé gratuite sur https://web3forms.com)
  web3formsKey: 'daacb7ce-1ea8-458a-9c64-8b9e57e1bd47',

  // --- Bandeau "Ils m'ont fait confiance" -------------------------------------
  clients: ['Legaasy', 'Hazim', 'Iza', 'Komiaa', 'Bramsbewz', 'Babouin roux'],

  // --- Lien du bouton "Voir toutes les vidéos" (ex : ton dossier Google Drive) -
  allVideosUrl: '',

  // --- Longs formats (3 conseillés) -------------------------------------------
  // youtubeId = la partie après "v=" dans le lien YouTube (ex : 'dQw4w9WgXcQ')
  longs: [
    { creator: 'Legaasy', title: '', youtubeId: '' },
    { creator: 'Hazim',   title: '', youtubeId: '' },
    { creator: 'Komiaa',  title: '', youtubeId: '' }
  ],

  // --- Shorts / TikTok --------------------------------------------------------
  // Soit un fichier vidéo dans assets/shorts/ (src: 'assets/shorts/mon-short.mp4'),
  // soit un Short YouTube (youtubeId: 'xxxxxxxxxxx').
  // poster = image de couverture optionnelle (assets/shorts/mon-short.jpg)
  shorts: [
    { creator: 'Legaasy',      src: '', youtubeId: '', poster: '' },
    { creator: 'Iza',          src: '', youtubeId: '', poster: '' },
    { creator: 'Komiaa',       src: '', youtubeId: '', poster: '' },
    { creator: 'Bramsbewz',    src: '', youtubeId: '', poster: '' },
    { creator: 'Hazim',        src: '', youtubeId: '', poster: '' },
    { creator: 'Babouin roux', src: '', youtubeId: '', poster: '' }
  ],

  // --- Avis -------------------------------------------------------------------
  // image = capture du message Discord (assets/avis/legaasy.png)
  // ou text = le message recopié. Un avis vide n'est pas affiché ;
  // si aucun avis n'est rempli, la section Avis est masquée.
  testimonials: [
    { creator: 'Legaasy',   image: '', text: '' },
    { creator: 'Komiaa',    image: '', text: '' },
    { creator: 'Bramsbewz', image: '', text: '' }
  ]
};
