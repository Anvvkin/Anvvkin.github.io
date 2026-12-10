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
