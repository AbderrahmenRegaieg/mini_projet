// Mon adresse e-mail (à remplacer par la vraie)
let monEmail = "abderrahmen.regaieg@example.com";

function envoyer() {
  let nom = document.getElementById("nom").value;
  let email = document.getElementById("email").value;
  let sujet = document.getElementById("sujet").value;
  let message = document.getElementById("message").value;

  // Vérifier que les champs sont remplis
  if (nom == "" || email == "" || message == "") {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  // Vérifier que l'e-mail contient un @
  if (email.indexOf("@") == -1) {
    alert("L'adresse e-mail n'est pas valide.");
    return;
  }

  // Ouvrir la messagerie avec le message déjà écrit
  let texte = "Nom : " + nom + "\nE-mail : " + email + "\n\n" + message;
  window.location.href = "mailto:" + monEmail
    + "?subject=" + encodeURIComponent(sujet)
    + "&body=" + encodeURIComponent(texte);
}
