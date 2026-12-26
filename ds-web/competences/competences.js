// Compter le nombre de compétences (le nombre de <li> de la page)
let competences = document.querySelectorAll(".bloc li");
document.getElementById("total").textContent = competences.length;
