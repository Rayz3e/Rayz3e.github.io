/**
 * Formulaire du portfolio Rayzee → Google Sheet + e-mail de notification.
 *
 * À coller dans : ton Google Sheet → Extensions → Apps Script (remplace tout le contenu).
 * Guide complet : outils/GUIDE-google-sheet.md
 */

// Adresse qui reçoit la notification. Laisse vide pour utiliser l'adresse de ton compte Google.
const EMAIL_NOTIFICATION = '';

// Nom de l'onglet du Google Sheet où les demandes sont rangées.
const NOM_ONGLET = 'Demandes';

// Identifiant du Google Sheet : la partie entre /d/ et /edit dans son adresse.
// Indispensable si le script a été créé à part (sinon, laisse vide).
const ID_SHEET = '';

function classeur() {
  return ID_SHEET ? SpreadsheetApp.openById(ID_SHEET) : SpreadsheetApp.getActiveSpreadsheet();
}

const ENTETES = ['Date', 'Pseudo', 'E-mail', 'Type de projet', 'Message', 'Statut'];

/** Reçoit chaque envoi du formulaire du site. */
function doPost(e) {
  const verrou = LockService.getScriptLock();
  verrou.tryLock(10000);
  try {
    const p = (e && e.parameter) || {};

    // Piège anti-robots : un humain ne remplit jamais ce champ caché.
    if (p.botcheck) return reponse({ success: true });

    const pseudo = texte(p.name, 100);
    const email = texte(p.email, 200);
    const type = texte(p.type_de_projet, 100);
    const message = texte(p.message, 5000);

    if (!pseudo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      return reponse({ success: false, message: 'Champs manquants ou e-mail invalide.' });
    }

    onglet().appendRow([new Date(), cellule(pseudo), cellule(email), cellule(type), cellule(message), 'Nouveau']);

    MailApp.sendEmail({
      to: EMAIL_NOTIFICATION || Session.getEffectiveUser().getEmail(),
      replyTo: email,
      name: 'Portfolio Rayzee',
      subject: 'Nouveau projet via le portfolio — ' + pseudo,
      body:
        'Nouvelle demande reçue depuis ton portfolio.\n\n' +
        'Pseudo : ' + pseudo + '\n' +
        'E-mail : ' + email + '\n' +
        'Type de projet : ' + type + '\n\n' +
        'Message :\n' + message + '\n\n' +
        '— Réponds directement à ce mail pour écrire à ' + pseudo + '.\n' +
        'Toutes les demandes : ' + classeur().getUrl()
    });

    return reponse({ success: true });
  } catch (err) {
    console.error(err);
    return reponse({ success: false, message: 'Erreur côté serveur.' });
  } finally {
    verrou.releaseLock();
  }
}

/** Permet de vérifier que le déploiement répond (ouvre l'URL /exec dans ton navigateur). */
function doGet() {
  return ContentService.createTextOutput('Le formulaire du portfolio Rayzee est bien relié à ce Google Sheet.');
}

/**
 * À lancer UNE fois depuis l'éditeur (bouton Exécuter) :
 * crée l'onglet, demande les autorisations et t'envoie un mail de test.
 */
function installer() {
  onglet();
  MailApp.sendEmail(
    EMAIL_NOTIFICATION || Session.getEffectiveUser().getEmail(),
    'Portfolio Rayzee — installation réussie',
    'Le script est prêt. Les prochaines demandes du formulaire arriveront ici et dans ton Google Sheet :\n' +
      classeur().getUrl()
  );
}

// ---------------------------------------------------------------------------

function onglet() {
  const fichier = classeur();
  let feuille = fichier.getSheetByName(NOM_ONGLET);
  if (!feuille) {
    feuille = fichier.insertSheet(NOM_ONGLET);
    feuille.appendRow(ENTETES);
    feuille.getRange(1, 1, 1, ENTETES.length).setFontWeight('bold').setBackground('#EDE9FE');
    feuille.setFrozenRows(1);
    feuille.setColumnWidth(1, 150);
    feuille.setColumnWidth(5, 420);
    feuille.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  }
  return feuille;
}

function texte(valeur, max) {
  return String(valeur == null ? '' : valeur).trim().slice(0, max);
}

// Empêche qu'un message commençant par = + - @ soit interprété comme une formule dans le Sheet.
function cellule(valeur) {
  return /^[=+\-@]/.test(valeur) ? "'" + valeur : valeur;
}

function reponse(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}
