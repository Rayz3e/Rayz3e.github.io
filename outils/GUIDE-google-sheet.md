# Relier le formulaire du portfolio à un Google Sheet

Chaque demande envoyée depuis le site :
- ajoute une ligne dans ton Google Sheet (date, pseudo, e-mail, type de projet, message, statut) ;
- t'envoie un mail. Il suffit de cliquer sur « Répondre » pour écrire directement au créateur.

Il faut environ 10 minutes.

## 1. Créer le Google Sheet
1. Ouvre **https://sheets.new** avec ton compte Google.
2. Renomme le fichier en haut à gauche, par exemple : `Demandes portfolio Rayzee`.

## 2. Coller le script
1. Dans le Sheet, ouvre le menu **Extensions → Apps Script**.
2. Efface tout le code présent dans l'éditeur.
3. Ouvre le fichier `outils/google-apps-script.gs` (dans ton dossier `Documents\Rayz3e.github.io`), copie **tout** son contenu et colle-le dans l'éditeur.
4. Optionnel : pour recevoir les mails sur une autre adresse que celle de ton compte Google, écris-la entre les guillemets de `EMAIL_NOTIFICATION = ''`.
5. Si le script a été créé à part (sans passer par **Extensions → Apps Script**), écris l'identifiant du Sheet dans `ID_SHEET`. C'est la partie de son adresse entre `/d/` et `/edit`.
6. Clique sur l'icône **Enregistrer** (la disquette).

## 3. Lancer l'installation (une seule fois)
1. En haut de l'éditeur, choisis la fonction **`installer`** dans la liste déroulante, puis clique sur **Exécuter**.
2. Google demande une autorisation : clique sur **Examiner les autorisations**, puis choisis ton compte.
3. Si un écran indique « Google n'a pas validé cette application », c'est normal : c'est **ton** script. Clique sur **Paramètres avancés**, puis sur **Accéder à … (non sécurisé)**, puis sur **Autoriser**.
4. Vérifie le résultat :
   - un onglet **Demandes** est apparu dans ton Sheet ;
   - tu as reçu le mail « Portfolio Rayzee — installation réussie ».

## 4. Publier le script
1. En haut à droite, clique sur **Déployer → Nouveau déploiement**.
2. Clique sur la roue dentée à côté de « Sélectionner le type » et choisis **Application Web**.
3. Règle les options :
   - **Description** : `Formulaire portfolio`
   - **Exécuter en tant que** : **Moi**
   - **Qui a accès** : **Tout le monde**. C'est indispensable pour que les visiteurs puissent envoyer le formulaire. Ils ne voient pas ton Sheet, ils peuvent seulement y ajouter une demande.
4. Clique sur **Déployer**, puis copie l'**URL de l'application Web**. Elle ressemble à `https://script.google.com/macros/s/……/exec`.

## 5. Brancher le site
Colle cette URL dans `js/content.js`, à la ligne `formEndpoint: ''`, ou envoie-la à Claude, qui s'en charge et remet le site en ligne.

Pour vérifier : ouvre l'URL dans ton navigateur. La phrase « Le formulaire du portfolio Rayzee est bien relié à ce Google Sheet. » doit s'afficher.

## Si tu modifies le script plus tard
Va dans **Déployer → Gérer les déploiements**, clique sur le crayon, choisis la version **Nouvelle version**, puis clique sur **Déployer**. L'URL reste la même, donc tu n'as rien à changer sur le site.

## Astuce
La colonne **Statut** est faite pour toi : remplace « Nouveau » par « Répondu », « En cours » ou « Signé » pour suivre tes clients.
