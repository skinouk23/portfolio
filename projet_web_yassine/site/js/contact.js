const formulaireContact = document.getElementById("contact-form");
const information = document.getElementById("contact-info");
const bouton = formulaireContact.querySelector("button");

formulaireContact.addEventListener("submit", async function (event) {

    event.preventDefault();

    const donnees = new FormData(formulaireContact);

    // Afficher un message pendant l'envoi
    information.textContent = "Envoi du message en cours...";
    information.style.color = "#174d9b";

    // Désactiver le bouton pendant l'envoi
    bouton.disabled = true;
    bouton.textContent = "Envoi en cours...";

    try {

        const reponse = await fetch(formulaireContact.action, {
            method: "POST",
            body: donnees,
            headers: {
                "Accept": "application/json"
            }
        });

        if (reponse.ok) {

            // Message de confirmation
            information.textContent = "Merci ! Votre message a été envoyé avec succès.";
            information.style.color = "green";

            // Vider les champs du formulaire
            formulaireContact.reset();

        } else {

            information.textContent = "Une erreur est survenue. Veuillez réessayer.";
            information.style.color = "red";

        }

    } catch (erreur) {

        // Gestion des erreurs de connexion
        information.textContent = "Erreur de connexion. Vérifiez votre connexion Internet.";
        information.style.color = "red";

    } finally {

        // Réactiver le bouton
        bouton.disabled = false;
        bouton.textContent = "Envoyer le message";

    }
});