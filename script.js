// Signale au CSS que JavaScript fonctionne (pour les animations d'apparition)
document.documentElement.classList.add("js");

const reduireAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ========== TEXTE QUI S'ÉCRIT ==========

const zoneTexte = document.getElementById("texte-tape");
let numeroEcriture = 0; // permet d'arrêter une écriture si on change de langue en cours de route

function ecrire(langue) {
  const texte = zoneTexte.dataset[langue];
  const monNumero = ++numeroEcriture;

  if (reduireAnimations) {
    zoneTexte.textContent = texte;
    return;
  }

  zoneTexte.textContent = "";
  let i = 0;

  function lettreSuivante() {
    if (monNumero !== numeroEcriture) return; // une autre langue a été choisie entre-temps
    i++;
    zoneTexte.textContent = texte.slice(0, i);
    if (i < texte.length) {
      setTimeout(lettreSuivante, 35);
    }
  }

  setTimeout(lettreSuivante, 300);
}

// ========== CHANGEMENT DE LANGUE FR / EN ==========

const TITRES = {
  fr: "Abdelkarim Ouaha Kabouri — Portfolio",
  en: "Abdelkarim Ouaha Kabouri — Portfolio"
};

const bouton = document.getElementById("lang-toggle");

function changerLangue(langue) {
  // Le CSS cache automatiquement les textes de l'autre langue
  document.documentElement.lang = langue;
  document.title = TITRES[langue];
  // Le bouton propose toujours l'autre langue
  bouton.textContent = langue === "fr" ? "EN" : "FR";
  ecrire(langue);
  try {
    localStorage.setItem("langue", langue);
  } catch (e) {
    // Stockage indisponible : pas grave, on ne retient simplement pas le choix
  }
}

// Langue de départ : celle choisie la dernière fois, sinon celle du navigateur
let langueSauvee = null;
try {
  langueSauvee = localStorage.getItem("langue");
} catch (e) {}

const langueNavigateur = navigator.language.startsWith("fr") ? "fr" : "en";
changerLangue(langueSauvee || langueNavigateur);

bouton.addEventListener("click", () => {
  const langueActuelle = document.documentElement.lang;
  changerLangue(langueActuelle === "fr" ? "en" : "fr");
});

// ========== APPARITION AU DÉFILEMENT ==========

const elementsAnimes = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduireAnimations) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target); // l'animation ne se joue qu'une fois
      }
    });
  }, { threshold: 0.15 });

  elementsAnimes.forEach((element) => observateur.observe(element));
} else {
  elementsAnimes.forEach((element) => element.classList.add("visible"));
}
