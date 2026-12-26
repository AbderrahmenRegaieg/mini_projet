// Ajouter l'avis du visiteur dans la liste
function ajouterAvis() {
  let avis = document.getElementById("avis").value;

  if (avis == "") {
    alert("Écrivez votre avis avant de cliquer.");
    return;
  }

  let nouvelElement = document.createElement("li");
  nouvelElement.className = "list-group-item";
  nouvelElement.textContent = avis;
  document.getElementById("listeAvis").appendChild(nouvelElement);

  // Vider le champ
  document.getElementById("avis").value = "";
}
