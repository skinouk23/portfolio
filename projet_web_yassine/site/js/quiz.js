// Les réponses correctes, dans le même ordre que les questions HTML.
const reponses = [
    {
        "index": 0,
        "text": "HyperText Markup Language"
    },
    {
        "index": 1,
        "text": "<main>"
    },
    {
        "index": 2,
        "text": "href"
    },
    {
        "index": 0,
        "text": "CSS"
    },
    {
        "index": 1,
        "text": ".titre"
    },
    {
        "index": 2,
        "text": "color"
    },
    {
        "index": 0,
        "text": "padding"
    },
    {
        "index": 1,
        "text": "<form>"
    },
    {
        "index": 2,
        "text": "radio"
    },
    {
        "index": 0,
        "text": "JavaScript"
    },
    {
        "index": 1,
        "text": "document.getElementById()"
    },
    {
        "index": 2,
        "text": "submit"
    }
];

const formulaire = document.getElementById("quiz-form");
const resultat = document.getElementById("resultat");
const note = document.getElementById("note");
const correction = document.getElementById("correction");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    let score = 0;
    correction.textContent = "";

    for (let i = 0; i < reponses.length; i++) {
        const choix = formulaire.querySelector('input[name="q' + (i + 1) + '"]:checked');
        const juste = choix !== null && Number(choix.value) === reponses[i].index;
        if (juste) {
            score++;
        }
        const ligne = document.createElement("li");
        ligne.textContent = reponses[i].text + (juste ? " — Correct" : " — À revoir");
        ligne.className = juste ? "correct" : "incorrect";
        correction.appendChild(ligne);
    }

    const surVingt = (score * 20 / reponses.length).toLocaleString("fr-FR", { maximumFractionDigits: 2 });
    note.textContent = "Votre note : " + score + " / " + reponses.length + " (" + surVingt + " / 20)";
    resultat.hidden = false;
    resultat.focus();
    resultat.scrollIntoView({ behavior: "smooth" });
});

formulaire.addEventListener("reset", function () {
    resultat.hidden = true;
    note.textContent = "";
    correction.textContent = "";
});
