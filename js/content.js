/*
  CONTENU DU SITE — c'est le seul fichier à modifier pour mettre à jour le portfolio.
  Laisse les guillemets ' ' autour des textes. Une ligne vide '' = information pas encore remplie.
*/
window.RAYZEE = {

  // --- Contact ---------------------------------------------------------------
  email: 'rayz3e.pro@gmail.com', // ton e-mail pro
  discordPseudo: 'rayz3e',   // ton pseudo Discord
  discordUserId: '',         // optionnel : ton identifiant Discord (chiffres) pour ouvrir ton profil
  // URL Google Apps Script (…/exec) : demandes rangées dans ton Google Sheet + mail. Prioritaire.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbxDpg60gQPCpP4QdVqdRF415feojK1BIGxc_Nze_5oWJ52v99jTUzxxiH74N_-zroKG/exec',
  // Secours, utilisé seulement si formEndpoint est vide (clé gratuite sur https://web3forms.com)
  web3formsKey: 'daacb7ce-1ea8-458a-9c64-8b9e57e1bd47',

  // --- Bandeau "Ils m'ont fait confiance" -------------------------------------
  clients: ['Legaasy', 'Hazim', 'Iza', 'Komiaa', 'Bramsbewz', 'Babouin roux'],

  // --- Mes montages -----------------------------------------------------------
  // Extraits de 3 minutes max, rangés dans assets/videos/.
  // format : 'long' (16:9) ou 'short' (vertical). poster = image d'aperçu. duration = durée affichée.
  // L'accueil tire au hasard 2 longs + 2 Shorts à chaque visite ;
  // la page videos.html les montre tous.
  videos: [
    { format: 'long',  src: 'assets/videos/long-01.mp4',  poster: 'assets/videos/long-01.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-02.mp4',  poster: 'assets/videos/long-02.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-03.mp4',  poster: 'assets/videos/long-03.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-04.mp4',  poster: 'assets/videos/long-04.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-05.mp4',  poster: 'assets/videos/long-05.jpg',  duration: '0:18' },
    { format: 'long',  src: 'assets/videos/long-06.mp4',  poster: 'assets/videos/long-06.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-07.mp4',  poster: 'assets/videos/long-07.jpg',  duration: '3:00' },
    { format: 'long',  src: 'assets/videos/long-08.mp4',  poster: 'assets/videos/long-08.jpg',  duration: '3:00' },
    { format: 'short', src: 'assets/videos/short-01.mp4', poster: 'assets/videos/short-01.jpg', duration: '0:51' },
    { format: 'short', src: 'assets/videos/short-02.mp4', poster: 'assets/videos/short-02.jpg', duration: '0:36' },
    { format: 'short', src: 'assets/videos/short-03.mp4', poster: 'assets/videos/short-03.jpg', duration: '0:29' }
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
