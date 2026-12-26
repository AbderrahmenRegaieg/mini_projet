# Explication du code — Site web personnel (HTML, CSS, JavaScript et Bootstrap)

## 1. Organisation des dossiers

Chaque page a **son propre dossier**. Dans chaque dossier, les fichiers portent le même nom que la page :
- le fichier **HTML** : le contenu de la page ;
- le fichier **CSS** : les petits réglages propres à **cette** page ;
- le fichier **JS** : un petit programme JavaScript qui rend la page interactive. Les pages Parcours, Événements, Matières et Passions n'en ont pas.

Les images d'une page sont rangées dans le même dossier que la page.

À la racine, le fichier **`style.css`** contient le CSS **commun à toutes les pages** (couleurs, police, menu, bandeau du titre, boutons). La mise en page est faite par **Bootstrap**.

```
ds-web/
├── index.html              → redirige vers la page d'accueil
├── style.css               → CSS commun à toutes les pages
├── accueil/      accueil.html      accueil.css      accueil.js      me.jpeg
├── parcours/     parcours.html     parcours.css                     (3 images de diplômes .svg)
├── competences/  competences.html  competences.css  competences.js
├── experiences/  experiences.html  experiences.css  experiences.js
├── evenements/   evenements.html   evenements.css                   (4 photos .jpeg)
├── matieres/     matieres.html     matieres.css
├── passions/     passions.html     passions.css                     (4 photos .jpg)
├── quiz/         quiz.html         quiz.css         quiz.js
├── contact/      contact.html      contact.css      contact.js
└── temoignage/   temoignage.html   temoignage.css   temoignage.js   iit.png
```

**Pour ouvrir le site :** double-cliquez sur `index.html` (ou sur `accueil/accueil.html`).

**Pourquoi un `index.html` à la racine ?** Sur GitHub Pages, l'adresse du site ouvre automatiquement le fichier `index.html`. Ce fichier contient une seule ligne utile :
```html
<meta http-equiv="refresh" content="0; url=accueil/accueil.html">
```
Elle envoie le visiteur vers la page d'accueil après 0 seconde.

---

## 2. Le HTML commun à toutes les pages

Toutes les pages ont la même structure :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="...">
  <title>Parcours - Abderrahmen Regaieg</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" ...>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo...">
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="parcours.css">
</head>
<body class="d-flex flex-column min-vh-100">
  <header class="sticky-top">
    <nav class="navbar navbar-expand-xl py-3" data-bs-theme="dark"> ... mon nom et le menu ... </nav>
  </header>
  <main class="flex-grow-1">
    <div class="bandeau"> ... le titre de la page <h1> ... </div>
    <section class="container py-5"> ... le contenu ... </section>
  </main>
  <footer class="text-white text-center p-4"> ... copyright ... </footer>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js" ...></script>
</body>
</html>
```

| Ligne | Rôle |
|---|---|
| `<!DOCTYPE html>` | Indique que la page est en HTML5 |
| `<html lang="fr">` | La page est en français |
| `<meta charset="UTF-8">` | Permet d'afficher les accents (é, à, ç…) |
| `<meta name="viewport" ...>` | Adapte l'affichage aux téléphones |
| `<meta name="description" ...>` | Le résumé de la page affiché par Google dans ses résultats |
| `<title>` | Le texte affiché dans l'onglet du navigateur |
| `<link ... bootstrap.min.css">` | Charge Bootstrap depuis Internet (voir la partie 3) |
| `<link ... fonts.googleapis.com ...>` | Charge la police **Archivo** depuis Google Fonts |
| `<link rel="stylesheet" href="../style.css">` | Relie la page au CSS commun (`..` = remonter d'un dossier) |
| `<link rel="stylesheet" href="parcours.css">` | Relie la page à **son** fichier CSS (dans le même dossier) |
| `<script ... bootstrap.bundle.min.js">` | Le JavaScript de Bootstrap : il ouvre et ferme le menu sur téléphone |
| `<script src="accueil.js">` | Sur les pages qui ont un fichier JS : relie la page à **son** programme. Il est placé à la fin du `<body>` pour que le HTML soit déjà chargé quand le script s'exécute |

### Les balises sémantiques (obligatoires selon l'énoncé)
Une balise sémantique indique le **rôle** de son contenu :

| Balise | Rôle |
|---|---|
| `<header>` | L'en-tête du site (mon nom et le menu) |
| `<nav>` | Le menu de navigation |
| `<main>` | Le contenu principal de la page |
| `<section>` | Une partie de la page |
| `<article>` | Un élément indépendant (un diplôme, un stage, un projet) |
| `<figure>` et `<figcaption>` | Une image et sa légende |
| `<blockquote>` | Une citation (le témoignage) |
| `<footer>` | Le pied de page |

Chaque page a **un seul** `<h1>` (son titre principal), puis des `<h2>` et des `<h3>` pour les parties.

### Le menu
```html
<header class="sticky-top">
  <nav class="navbar navbar-expand-xl py-3" data-bs-theme="dark">
    <div class="container">
      <a href="../accueil/accueil.html" class="navbar-brand">Abderrahmen Regaieg</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" ...>
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <div class="navbar-nav ms-auto">
          <a href="../accueil/accueil.html" class="nav-link">Accueil</a>
          <a href="../parcours/parcours.html" class="nav-link active" aria-current="page">Parcours</a>
          ...
        </div>
      </div>
    </div>
  </nav>
</header>
```
C'est le composant **navbar** de Bootstrap :
- `navbar-brand` : mon nom, à gauche. C'est aussi un lien vers l'accueil.
- `navbar-expand-xl` : à partir de 1200 px, les liens sont sur une ligne. En dessous, ils sont cachés derrière un bouton ☰ (« hamburger »), car il y a 10 liens.
- `navbar-toggler` est ce bouton. `data-bs-toggle="collapse"` dit « ouvre ou ferme quelque chose », et `data-bs-target="#menu"` dit **quoi** : l'élément qui a `id="menu"`. Je n'écris pas de JavaScript, celui de Bootstrap s'en occupe.
- `sticky-top` : le menu reste visible en haut quand on descend dans la page.
- `ms-auto` : marge automatique à gauche, donc les liens sont poussés à droite.
- `data-bs-theme="dark"` : le bouton ☰ est blanc, pour être visible sur le fond foncé.
- `..` veut dire « remonter d'un dossier ». Depuis `parcours/parcours.html`, `../accueil/accueil.html` signifie : sortir du dossier `parcours`, entrer dans le dossier `accueil`, ouvrir `accueil.html`.
- `active` est mis sur le lien de la page où l'on se trouve, et mon CSS l'affiche en jaune. `aria-current="page"` donne la même information aux lecteurs d'écran (pour les personnes malvoyantes).

---

## 3. Bootstrap et mon CSS

### Bootstrap, c'est quoi ?
Bootstrap est une bibliothèque gratuite : un **fichier CSS déjà écrit**, qui contient des centaines de classes prêtes à utiliser. Au lieu d'écrire `padding: 24px` dans mon CSS, j'écris `class="p-4"` dans mon HTML.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
      integrity="sha384-..." crossorigin="anonymous">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo...">
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="accueil.css">
```
- Le fichier est chargé depuis un **CDN** (un serveur qui distribue des fichiers sur Internet). Je n'ai rien à télécharger, mais il faut une connexion Internet.
- `integrity` est l'empreinte du fichier : si quelqu'un le modifie sur le serveur, le navigateur refuse de le charger.
- **L'ordre est important :** Bootstrap est chargé **avant** mon CSS. Quand deux règles ont la même priorité, c'est la dernière lue qui gagne, donc mes couleurs remplacent celles de Bootstrap.
- Bootstrap a aussi un fichier **JavaScript** (`bootstrap.bundle.min.js`), chargé à la fin du `<body>`. Je l'utilise seulement pour le menu sur téléphone.

### Les classes Bootstrap que j'utilise

| Classe | Effet |
|---|---|
| `container` | Centre le contenu et limite sa largeur |
| `row` et `col-...` | La **grille** : `row` = une ligne, `col` = une colonne |
| `g-3`, `g-4`, `gap-2`, `gap-3` | Espace entre les éléments |
| `d-flex` | `display: flex` : les éléments se placent côte à côte |
| `flex-wrap` | Les éléments passent à la ligne s'il n'y a plus de place |
| `align-items-center`, `align-items-end` | Aligne les éléments d'une ligne au milieu ou en bas |
| `p-4`, `py-4`, `py-5` | `padding` : de tous les côtés, ou en haut et en bas (`y`) |
| `mb-0`, `mb-3`, `mb-4` | `margin-bottom` (marge en bas) : 0, 16 px, 24 px |
| `h3`, `h4`, `h5` | Donne la **taille** d'un titre plus petit, sans changer la balise |
| `fs-4`, `fs-5`, `fs-6` | Taille du texte (`fs` = font-size ; plus le nombre est petit, plus le texte est grand) |
| `fw-semibold`, `fw-bold` | Texte plus gras |
| `text-white`, `text-primary` | Texte blanc, texte de la couleur principale |
| `bg-primary-subtle` | Fond bleu très clair |
| `border-bottom` | Trait en bas du bloc |
| `rounded` | Coins arrondis |
| `list-unstyled` | Liste sans les puces |
| `img-fluid` | L'image ne dépasse jamais la largeur de son bloc |
| `h-100` | Hauteur 100 % |

Et des **composants**, c'est-à-dire des blocs tout prêts :

| Composant | Classes | Où |
|---|---|---|
| Menu | `navbar`, `navbar-nav`, `nav-link`, `navbar-toggler` | toutes les pages |
| Bouton | `btn btn-primary`, `btn btn-warning`, `btn btn-outline-light`, `btn-lg` | Accueil, Quiz, Contact, Témoignage |
| Étiquette | `badge` | Compétences, Stages, Matières |
| Liste | `list-group`, `list-group-item` | Accueil, Quiz, Témoignage |
| Tableau | `table table-hover` | Matières |
| Formulaire | `form-control`, `form-select`, `form-check`, `input-group` | Contact, Quiz, Témoignage |

### La grille (responsive)
Bootstrap divise la largeur en **12 colonnes**.
```html
<div class="row g-4">
  <div class="col-md-5"> ... </div>
  <div class="col-md-7"> ... </div>
</div>
```
- À partir de 768 px (`md`), le premier bloc prend 5 colonnes sur 12 et le deuxième 7 sur 12 : ils sont côte à côte (5 + 7 = 12).
- Sur téléphone, aucune classe ne s'applique : chaque bloc prend toute la largeur, l'un sous l'autre.

| Lettres | À partir de |
|---|---|
| `sm` | 576 px |
| `md` | 768 px (tablette) |
| `lg` | 992 px (ordinateur) |
| `xl` | 1200 px (grand écran) |

### Le pied de page toujours en bas
```html
<body class="d-flex flex-column min-vh-100">
  <main class="flex-grow-1">
```
- `min-vh-100` : la page prend **au moins** toute la hauteur de l'écran.
- `d-flex flex-column` : l'en-tête, le contenu et le pied de page sont rangés l'un sous l'autre.
- `flex-grow-1` : `<main>` occupe tout l'espace libre et pousse le `<footer>` en bas, même si la page est courte.

### Mon CSS commun : `style.css`
Il est écrit **une seule fois** et chargé par les 10 pages. Pour changer une couleur sur tout le site, je modifie un seul fichier.

Il commence par des **variables CSS** :
```css
:root {
  --nuit: #0b1a48;
  --bleu-fonce: #1e3a8a;
  --bleu-pale: #eaf0fc;
  --jaune: #ffd54a;

  --bs-primary-rgb: 30, 58, 138;
  --bs-font-sans-serif: "Archivo", Arial, sans-serif;
}
```
- Une variable CSS commence par `--`. On l'utilise avec `var(...)`, par exemple `color: var(--jaune);`.
- `:root` = toute la page : les variables sont utilisables partout.
- Les variables `--bs-...` sont celles **de Bootstrap**. Je les remplace par mes valeurs : par exemple `--bs-primary-rgb` est sa couleur principale (30, 58, 138 = `#1e3a8a`), et `--bs-font-sans-serif` est sa police. Si Archivo ne se charge pas, le navigateur prend Arial.

**Pourquoi ces couleurs ?** Le bleu nuit domine et le jaune sert seulement à attirer l'œil : le bouton principal, la page actuelle, les chiffres importants. Le texte reste bien lisible, car le contraste est fort.

| Règle | Effet |
|---|---|
| `h1, h2, h3 { font-weight: 800; font-stretch: 125%; }` | Titres très gras et **larges** (Archivo permet de changer la largeur des lettres) |
| `h1 { font-size: clamp(2rem, 5vw, 3.75rem); }` | La taille grandit avec l'écran : jamais moins de 2rem, jamais plus de 3.75rem (1rem = 16 px, `vw` = % de la largeur de l'écran) |
| `.navbar { background-color: var(--nuit); }` | Menu bleu nuit |
| `.navbar .nav-link:hover { color: var(--jaune); }` | `:hover` = quand la souris passe dessus : le lien devient jaune |
| `.navbar .nav-link.active { color: var(--jaune); }` | Le lien de la page actuelle est jaune |
| `.bandeau { ... }` | Le grand bloc bleu nuit qui contient le titre de la page |
| `.chiffre { color: var(--jaune); font-size: 3rem; }` | Les grands chiffres jaunes (24 compétences, 8 mois de stages) |
| `.btn-primary { --bs-btn-bg: var(--bleu-fonce); ... }` | Boutons bleus, plus foncés au survol |
| `.btn-warning { --bs-btn-bg: var(--jaune); ... }` | Bouton jaune, blanc au survol |
| `.form-control:focus { ... }` | `:focus` = quand on clique dans un champ : sa bordure devient bleue |
| `a:focus-visible { outline: 3px solid var(--jaune); }` | Contour jaune quand on navigue avec la touche Tab |

**Rappels :**
- `color` = couleur du texte, `background-color` = couleur du fond.
- `padding` = espace **à l'intérieur** d'un élément, `margin` = espace **à l'extérieur**.
- `#1e3a8a` est une couleur en hexadécimal (rouge-vert-bleu).

---

## 4. Les pages une par une

### 4.1 Accueil (`accueil/`)
**HTML :** 2 sections :
1. **La présentation :** mon nom en grand, une courte biographie, deux boutons et ma photo.
2. **Mes réseaux sociaux :** GitHub, LinkedIn, e-mail. `target="_blank"` ouvre le lien dans un nouvel onglet.

**Bootstrap :**
- `row`, `col-lg-8` et `col-lg-4` : le texte prend 8 colonnes sur 12 et la photo 4. Sur téléphone, la photo passe sous le texte.
- `align-items-end` : la photo est posée en bas de la section.
- `btn btn-warning` (bouton principal, jaune) et `btn btn-outline-light` (bouton secondaire, seulement un contour).
- `list-group list-group-flush` : les réseaux sociaux, séparés par des traits, sans bordure autour.

**CSS :** `.portrait` est un cadre en forme d'arche (`border-radius: 150px 150px 0 0` = seulement les deux coins du haut). L'image est plus grande que le cadre, et `overflow: hidden` cache ce qui dépasse.

**JS :** affiche « Bonjour » ou « Bonsoir » selon l'heure.
```js
let heure = new Date().getHours();     // l'heure actuelle (0 à 23)
let message;

if (heure < 18) {
  message = "Bonjour et bienvenue !";
} else {
  message = "Bonsoir et bienvenue !";
}

document.getElementById("salutation").textContent = message;
```
- `new Date()` crée la date actuelle ; `.getHours()` donne l'heure.
- `if / else` : si l'heure est avant 18 h, on dit bonjour, sinon bonsoir.
- `document.getElementById("salutation")` trouve l'élément HTML qui a `id="salutation"`.
- `.textContent = message` écrit le texte dans cet élément.

### 4.2 Parcours (`parcours/`)
**HTML :** un `<article class="diplome ...">` par diplôme (date + titre + établissement + image), puis la liste des certifications.

**Bootstrap :**
- `row` avec `col-md-3`, `col-md-6`, `col-md-3` : la date, le texte et l'image sont sur une ligne (3 + 6 + 3 = 12). Sur téléphone, ils sont l'un sous l'autre.
- `border-bottom` trace un trait sous chaque diplôme.
- `img-fluid` adapte l'image à la largeur de sa colonne.
- Les certifications sont dans deux blocs `bg-primary-subtle rounded`, côte à côte avec `col-md-6`.

**CSS :** `.date` affiche les années en grand, en gras et en bleu.

**JS :** aucun.

### 4.3 Compétences (`competences/`)
**HTML :** 6 blocs (langages, frameworks, bases de données, outils et méthodes, design, langues), chacun avec une liste `<ul>`. Le total est affiché en grand dans le bandeau.

**Bootstrap :**
- `col-md-4` et `col-md-8` : le nom du bloc est à gauche et ses compétences à droite.
- Chaque compétence est une étiquette (`badge bg-primary-subtle text-primary`).
- `d-flex flex-wrap gap-2` place les étiquettes côte à côte, et les fait passer à la ligne s'il n'y a plus de place.

**CSS :** `.bloc .badge` agrandit un peu l'intérieur des étiquettes. `em` est une unité qui dépend de la taille du texte.

**JS :** compte automatiquement le nombre de compétences.
```js
let competences = document.querySelectorAll(".bloc li");
document.getElementById("total").textContent = competences.length;
```
- `querySelectorAll(".bloc li")` récupère **tous** les `<li>` qui sont dans un élément de classe `bloc`.
- `.length` donne leur nombre (24). Si vous ajoutez une compétence dans le HTML, le total se met à jour tout seul.

### 4.4 Stages (`experiences/`)
**HTML :** un `<article class="stage ...">` par expérience, avec le **lieu**, la **durée** et l'**objectif** (comme le demande l'énoncé). J'utilise une **liste de définitions** :
```html
<dl class="row mb-0">
  <dt class="col-sm-3">Lieu</dt>
  <dd class="col-sm-9">FSEGS, Sfax</dd>
</dl>
```
`<dl>` = la liste, `<dt>` = le terme, `<dd>` = sa valeur.

**Bootstrap :** `col-sm-3` et `col-sm-9` alignent les termes à gauche et les valeurs à droite. Chaque technologie est dans un `badge`. La durée totale est affichée en grand dans le bandeau.

**CSS :** `.stage dt` met les termes en bleu, et `max-width: 850px` évite des lignes trop longues.

**JS :** calcule la durée totale des stages.
```js
let dureePFE = 5;
let dureeStage = 3;
let total = dureePFE + dureeStage;     // 8
document.getElementById("duree").textContent = total;
```

### 4.5 Événements (`evenements/`)
**HTML :** une `<figure>` par événement (CodeFiesta, MagicaCode, formations NVIDIA et Scrum) : la photo, puis le nom et la description dans la légende `<figcaption>`. L'attribut `alt` décrit l'image (affiché si l'image ne se charge pas).

**Bootstrap :** `col-md-6` : 2 photos par ligne à partir de 768 px, 1 sur téléphone. `gx-4` et `gy-5` règlent l'espace horizontal (`x`) et vertical (`y`).

**CSS :**
```css
.evenement img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: top;
}
```
- `aspect-ratio: 4 / 3` donne le même format à toutes les photos.
- `object-fit: cover` remplit le cadre **sans déformer** la photo : ce qui dépasse est coupé.
- `object-position: top` garde le haut de la photo, pour ne pas couper les visages.

**JS :** aucun.

### 4.6 Matières (`matieres/`)
**HTML :** un tableau `<table>` : `<thead>` = la ligne des titres, `<tbody>` = les données, `<tr>` = une ligne, `<th>` = une case de titre, `<td>` = une case normale. Puis un `<article>` par projet. `scope="col"` indique que chaque `<th>` est le titre d'une **colonne**.

**Bootstrap :**
- `table` : met en forme le tableau (largeur 100 %, trait sous chaque ligne).
- `table-hover` : la ligne sous la souris devient grise.
- `col-lg-4` : les 3 projets sont côte à côte sur ordinateur.
- `h-100 d-flex flex-column` et `mt-auto` : les 3 blocs ont la même hauteur, et les étiquettes sont toujours en bas.

**CSS :** `.table th` met les titres en bleu, avec un trait épais en dessous. J'écris `.table th` et pas seulement `th`, parce que la règle de Bootstrap est plus précise que `th` seul et gagnerait.

**JS :** aucun.

### 4.7 Passions (`passions/`)
**HTML :** 4 photos (design, montage vidéo, football, voyages) avec leur légende, puis la liste de mes qualités.

**Bootstrap :** les largeurs alternent, `col-md-5` puis `col-md-7`, et l'inverse sur la deuxième ligne. C'est plus vivant que 4 blocs identiques.

**CSS :**
- `.passion` a `position: relative`, et sa légende a `position: absolute` avec `bottom: 0` : la légende est posée **sur** la photo, en bas.
- `linear-gradient(transparent, var(--nuit))` ajoute un dégradé foncé derrière le texte, pour qu'il reste lisible.
- `.passion:hover img { transform: scale(1.05); }` : la photo grossit de 5 % quand la souris passe dessus. `transition` rend ce mouvement progressif, et `overflow: hidden` cache ce qui dépasse du cadre.

**JS :** aucun.

### 4.8 Quiz (`quiz/`) — la page la plus importante en JavaScript
**HTML :** 10 questions. Chaque question a 3 réponses sous forme de boutons radio :
```html
<fieldset class="question bg-primary-subtle rounded p-4 h-100">
  <legend class="fs-5 fw-bold">1. Que signifie HTML ?</legend>
  <div class="form-check">
    <label class="form-check-label"><input type="radio" class="form-check-input" name="q1" value="a"> HyperText Markup Language</label>
  </div>
  <div class="form-check">
    <label class="form-check-label"><input type="radio" class="form-check-input" name="q1" value="b"> High Tech Modern Language</label>
  </div>
  ...
</fieldset>
```
- `<fieldset>` regroupe les réponses d'une même question, et `<legend>` donne le titre du groupe (la question).
- `type="radio"` : on ne peut cocher **qu'une seule** réponse parmi celles qui ont le même `name` (`q1`).
- `value="a"` : la valeur que le JavaScript compare avec la bonne réponse.
- `&lt;` et `&gt;` servent à afficher `<` et `>` dans le texte (sinon le navigateur croit que c'est une balise).
- Le bouton `Valider` appelle `corriger()`. Le bouton `type="reset"` décoche tout.

**Bootstrap :**
- `row row-cols-1 row-cols-lg-2` : 2 questions par ligne sur ordinateur, 1 sur téléphone.
- `form-check`, `form-check-input` et `form-check-label` mettent en forme les boutons radio.
- `btn btn-outline-secondary` donne un bouton « Recommencer » gris, avec seulement un contour.
- `list-group-item-success` (vert) et `list-group-item-danger` (rouge) colorent la correction.

**CSS :** `.form-check-input { border-color: var(--bleu-fonce); }` rend les cercles bien visibles sur le fond bleu clair. `#note` affiche la note en grand sur un fond jaune.

**JS :**
```js
let bonnesReponses = ["a", "b", "c", "b", "a", "b", "c", "a", "b", "a"];
let textesReponses = ["HyperText Markup Language", "&lt;main&gt;", ...];

function corriger() {
  let note = 0;
  let correction = "";

  for (let i = 0; i < bonnesReponses.length; i++) {
    let numero = i + 1;
    let choix = document.querySelector('input[name="q' + numero + '"]:checked');

    if (choix != null && choix.value == bonnesReponses[i]) {
      note = note + 1;
      correction += '<li class="list-group-item list-group-item-success">Question ' + numero + ' : correct</li>';
    } else {
      correction += '<li class="list-group-item list-group-item-danger">Question ' + numero + ' : faux. Bonne réponse : ' + textesReponses[i] + '</li>';
    }
  }

  document.getElementById("note").textContent = "Votre note : " + note + " / " + bonnesReponses.length;
  document.getElementById("correction").innerHTML = correction;
}
```
Explication pas à pas :
1. `bonnesReponses` : tableau qui contient la bonne lettre de chaque question. `bonnesReponses[0]` est la réponse de la question 1.
2. `textesReponses` : le texte de chaque bonne réponse, pour l'afficher dans la correction.
3. `note` commence à 0 et `correction` est un texte vide.
4. La boucle `for` répète les mêmes instructions pour `i = 0, 1, 2, …, 9`, donc pour les 10 questions. `numero = i + 1` donne le numéro de la question (1 à 10).
5. `'input[name="q' + numero + '"]:checked'` construit par exemple `input[name="q3"]:checked`, c'est-à-dire « le bouton coché de la question 3 ». Si rien n'est coché, `choix` vaut `null`.
6. Si une réponse est cochée (`choix != null`) **et** (`&&`) que sa valeur est la bonne, on ajoute 1 à la note et une ligne verte « correct ». Sinon, on ajoute une ligne rouge avec la bonne réponse.
7. `+=` ajoute du texte à la fin de `correction`.
8. À la fin, on affiche la note avec `textContent`, et la liste des réponses avec `innerHTML` (car la correction contient des balises `<li>`).

L'énoncé demande que la note soit accompagnée de la liste des réponses correctes : c'est la liste `<ul id="correction">`.

### 4.9 Contact (`contact/`)
**HTML :** à gauche, une phrase qui explique ce qui se passe quand on clique sur « Envoyer ». À droite, un formulaire avec le nom, l'e-mail, le sujet (`<select>`), le message (`<textarea>`) et un bouton. `<label for="nom">` est relié au champ `id="nom"` : cliquer sur le texte place le curseur dans le champ.

**Bootstrap :**
- `form-label` : met en forme le titre d'un champ.
- `form-control` (pour `<input>` et `<textarea>`) et `form-select` (pour `<select>`) : le champ prend toute la largeur, avec une bordure et des coins arrondis.
- `form-control-lg` et `form-select-lg` : des champs plus grands, plus faciles à toucher sur téléphone.
- `row` et `col-md-6` : le nom et l'e-mail sont côte à côte à partir de 768 px.
- `mb-3` : chaque champ est dans une `<div>` qui laisse un espace en dessous.

`autocomplete="name"` et `autocomplete="email"` permettent au navigateur de proposer le nom et l'e-mail du visiteur.

**CSS :** `.form-label { font-weight: 700; }` met les titres des champs en gras.

**JS :**
```js
let monEmail = "abderrahmen.regaieg@example.com";

function envoyer() {
  let nom = document.getElementById("nom").value;
  ...
  if (nom == "" || email == "" || message == "") {
    alert("Veuillez remplir tous les champs.");
    return;
  }
  if (email.indexOf("@") == -1) {
    alert("L'adresse e-mail n'est pas valide.");
    return;
  }
  let texte = "Nom : " + nom + "\nE-mail : " + email + "\n\n" + message;
  window.location.href = "mailto:" + monEmail
    + "?subject=" + encodeURIComponent(sujet)
    + "&body=" + encodeURIComponent(texte);
}
```
- `.value` lit ce que le visiteur a tapé dans un champ.
- `||` veut dire « ou » : si **un seul** champ est vide, on affiche un message avec `alert()` et `return` arrête la fonction.
- `email.indexOf("@")` cherche le caractère `@`. S'il n'existe pas, le résultat est `-1` : l'adresse est refusée.
- `\n` = retour à la ligne.
- `mailto:` ouvre la messagerie du visiteur (Outlook, Gmail…) avec le sujet et le message déjà écrits. Il ne reste qu'à cliquer sur « Envoyer ». On utilise cette méthode parce qu'un site HTML/CSS/JS simple n'a pas de serveur pour envoyer un e-mail lui-même.
- `encodeURIComponent()` transforme les espaces et les accents pour qu'ils soient acceptés dans un lien.

### 4.10 Témoignage IIT (`temoignage/`)
**HTML :** mon témoignage dans un `<blockquote>`, à l'intérieur du bandeau, puis un champ pour que le visiteur laisse son avis. `aria-label` donne un nom au champ pour les lecteurs d'écran.

**Bootstrap :** `col-lg-9` et `col-lg-3` placent le logo à côté de la citation sur ordinateur. `input-group` colle le champ et le bouton « Ajouter » l'un à l'autre.

**CSS :** `blockquote { border-left: 6px solid var(--jaune); }` dessine une barre jaune à gauche de la citation, et `clamp()` adapte la taille du texte à l'écran.

**JS :** ajoute l'avis du visiteur dans la liste.
```js
function ajouterAvis() {
  let avis = document.getElementById("avis").value;

  if (avis == "") {
    alert("Écrivez votre avis avant de cliquer.");
    return;
  }

  let nouvelElement = document.createElement("li");   // crée un nouveau <li>
  nouvelElement.className = "list-group-item";         // lui donne la classe de Bootstrap
  nouvelElement.textContent = avis;                    // met le texte dedans
  document.getElementById("listeAvis").appendChild(nouvelElement);  // l'ajoute à la liste

  document.getElementById("avis").value = "";          // vide le champ
}
```
L'avis n'est pas enregistré : il disparaît si on recharge la page (il faudrait un serveur et une base de données).

---

## 5. Résumé des notions JavaScript utilisées

| Notion | Exemple | Page |
|---|---|---|
| Variable | `let note = 0;` | toutes les pages qui ont un fichier JS |
| Condition | `if (...) { } else { }` | accueil, quiz, contact, témoignage |
| Boucle | `for (let i = 0; i < 10; i++)` | quiz |
| Tableau | `["a", "b", "c"]`, `tableau[i]`, `.length` | quiz |
| Fonction | `function corriger() { }` | quiz, contact, témoignage |
| Événement clic | `onclick="corriger()"` | quiz, contact, témoignage |
| Trouver un élément | `getElementById`, `querySelector`, `querySelectorAll` | toutes les pages qui ont un fichier JS |
| Lire un champ | `.value` | contact, témoignage, quiz |
| Modifier la page | `textContent`, `innerHTML`, `className` | accueil, compétences, stages, quiz, témoignage |
| Créer un élément | `createElement`, `appendChild` | témoignage |
| Message | `alert()` | contact, témoignage |
| Date | `new Date().getHours()` | accueil |

---

## 6. À modifier avant le rendu
1. **Votre e-mail :** la variable `monEmail` dans `contact/contact.js`.
2. **Vos liens GitHub et LinkedIn :** dans `accueil/accueil.html`.
3. **Les images des diplômes :** les 3 fichiers `.svg` du dossier `parcours/` sont des dessins, pas vos vrais diplômes. Si vous les remplacez par des `.jpg`, changez aussi le nom dans l'attribut `src` du HTML.
4. **Vérifiez les matières et le témoignage**, et écrivez le témoignage avec vos propres mots.
5. **Bootstrap et Google Fonts :** vérifiez que l'énoncé les autorise, et prévoyez une connexion Internet le jour de la présentation (sans elle, la mise en page et la police disparaissent).

## 7. Mettre le site sur GitHub
1. Créez un dépôt sur github.com, puis envoyez-y le contenu du dossier `ds-web` (bouton « Add file → Upload files », glissez tous les dossiers).
2. Dans le dépôt : **Settings → Pages → Branch : main → Save**.
3. Après une minute, le site est en ligne à l'adresse `https://votre-compte.github.io/nom-du-depot/`.
