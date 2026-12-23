// Remplacer la chaîne vide par votre véritable adresse e-mail avant publication.
const destinataire = "";
const formulaireContact = document.getElementById("contact-form");
const information = document.getElementById("contact-info");

formulaireContact.addEventListener("submit", function (event) {
    event.preventDefault();
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();
    const corps = "Nom : " + nom + "\r\nE-mail : " + email + "\r\n\r\n" + message;
    const lien = "mailto:" + destinataire + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);

    if (destinataire === "") {
        information.textContent = "L'adresse du destinataire n'est pas encore configurée. Ajoutez-la dans votre messagerie avant l'envoi.";
    } else {
        information.textContent = "Votre brouillon va s'ouvrir dans votre application de messagerie. Vérifiez-le avant de l'envoyer.";
    }
    window.location.href = lien;
});
