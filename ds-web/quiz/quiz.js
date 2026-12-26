// Les bonnes réponses (dans l'ordre des questions)
let bonnesReponses = ["a", "b", "c", "b", "a", "b", "c", "a", "b", "a"];

// Le texte des bonnes réponses (pour les afficher dans la correction)
let textesReponses = [
  "HyperText Markup Language",
  "&lt;main&gt;",
  "color",
  "# (dièse)",
  "&lt;img&gt;",
  "&lt;a&gt;",
  "const",
  "alert()",
  "&lt;ul&gt;",
  "required"
];

function corriger() {
  let note = 0;
  let correction = "";

  // On regarde les questions une par une
  for (let i = 0; i < bonnesReponses.length; i++) {
    let numero = i + 1;

    // La réponse cochée pour cette question (null si rien n'est coché)
    let choix = document.querySelector('input[name="q' + numero + '"]:checked');

    if (choix != null && choix.value == bonnesReponses[i]) {
      note = note + 1;
      correction += '<li class="list-group-item list-group-item-success">Question ' + numero + ' : correct</li>';
    } else {
      correction += '<li class="list-group-item list-group-item-danger">Question ' + numero + ' : faux. Bonne réponse : ' + textesReponses[i] + '</li>';
    }
  }

  // Afficher la note et la liste des bonnes réponses
  document.getElementById("note").textContent = "Votre note : " + note + " / " + bonnesReponses.length;
  document.getElementById("correction").innerHTML = correction;
}
