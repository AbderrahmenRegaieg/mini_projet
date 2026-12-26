// Afficher "Bonjour" ou "Bonsoir" selon l'heure
let heure = new Date().getHours();
let message;

if (heure < 18) {
  message = "Bonjour et bienvenue !";
} else {
  message = "Bonsoir et bienvenue !";
}

document.getElementById("salutation").textContent = message;
