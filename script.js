const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#author-name");
const commentInput = document.querySelector("#comment-text");
const errorMessage = document.querySelector("#form-error");
const commentsList = document.querySelector("#comments-list");

function afficherErreur(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function masquerErreur() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

function creerCarteCommentaire(auteur, texte) {
  const carte = document.createElement("article");
  carte.className = "comment-item";

  const auteurEl = document.createElement("p");
  auteurEl.className = "comment-author";
  auteurEl.textContent = auteur;

  const texteEl = document.createElement("p");
  texteEl.className = "comment-body";
  texteEl.textContent = texte;

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.className = "btn-delete";
  boutonSupprimer.textContent = "🗑️ Supprimer";

  boutonSupprimer.addEventListener("click", function () {
    carte.remove();
  });

  carte.appendChild(auteurEl);
  carte.appendChild(texteEl);
  carte.appendChild(boutonSupprimer);

  return carte;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = nameInput.value.trim();
  const commentaire = commentInput.value.trim();

  if (nom.length < 2) {
    afficherErreur("Le nom doit contenir au moins 2 caractères.");
    return;
  }

  if (commentaire.length < 10) {
    afficherErreur("Le commentaire doit contenir au moins 10 caractères.");
    return;
  }

  masquerErreur();

  const nouvelleCarte = creerCarteCommentaire(nom, commentaire);
  commentsList.appendChild(nouvelleCarte);

  form.reset();
});