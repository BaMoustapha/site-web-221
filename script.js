"use strict";

/* Menu mobile : bouton, fermeture au clic sur un lien, à la touche Échap,
   au clic à l'extérieur et au retour en affichage large. */
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu");
  if (!toggle || !menu) return;

  function isOpen() {
    return menu.classList.contains("open");
  }

  function setOpen(open, returnFocus) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) setOpen(false, true);
  });

  document.addEventListener("click", function (event) {
    if (isOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && isOpen()) setOpen(false);
  });
})();

/* Formulaire de devis : compose un message et ouvre WhatsApp, sans serveur. */
(function () {
  var form = document.getElementById("devis-form");
  var status = document.getElementById("devis-status");
  if (!form || !status) return;

  var NUMERO = "221776827294";

  function valeur(nom) {
    return form.elements[nom].value.replace(/\s+/g, " ").trim();
  }

  function composerMessage() {
    var lignes = [
      "Bonjour, je souhaite un devis pour un site web.",
      "",
      "Nom : " + valeur("nom"),
      "Type de site : " + valeur("type"),
      "Budget : " + valeur("budget"),
      "Délai : " + valeur("delai")
    ];
    var projet = form.elements.message.value.trim();
    if (projet) lignes.push("", "Projet : " + projet);
    return lignes.join("\n");
  }

  var MESSAGES = {
    nom: "Indiquez votre nom.",
    type: "Choisissez un type de site."
  };

  function afficherErreur(nom, message) {
    var zone = document.getElementById("err-" + nom);
    if (zone) zone.textContent = message;
  }

  function champsInvalides() {
    var invalides = [];
    ["nom", "type"].forEach(function (nom) {
      var champ = form.elements[nom];
      var vide = champ.value.trim() === "";
      champ.setAttribute("aria-invalid", String(vide));
      afficherErreur(nom, vide ? MESSAGES[nom] : "");
      if (vide) invalides.push(champ);
    });
    return invalides;
  }

  form.addEventListener("input", function (event) {
    if (event.target.getAttribute("aria-invalid") === "true" && event.target.value.trim() !== "") {
      event.target.setAttribute("aria-invalid", "false");
      afficherErreur(event.target.name, "");
      if (!form.querySelector("[aria-invalid=true]")) status.textContent = "";
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var invalides = champsInvalides();
    if (invalides.length) {
      status.textContent = invalides.length > 1 ? "Deux champs sont à corriger." : "Un champ est à corriger.";
      invalides[0].focus();
      return;
    }
    var url = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(composerMessage());
    var lien = document.createElement("a");
    lien.href = url;
    lien.target = "_blank";
    lien.rel = "noopener";
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
    status.textContent = "";
    var texte = document.createTextNode("WhatsApp s'ouvre avec votre message. Si rien ne se passe, ");
    var secours = document.createElement("a");
    secours.href = url;
    secours.target = "_blank";
    secours.rel = "noopener";
    secours.textContent = "ouvrir WhatsApp ici";
    status.appendChild(texte);
    status.appendChild(secours);
    status.appendChild(document.createTextNode("."));
  });
})();

/* Le bouton flottant WhatsApp se masque quand le hero ou la section contact est visible. */
(function () {
  var bouton = document.querySelector(".fab");
  var zones = [document.querySelector(".hero"), document.getElementById("contact")];
  if (!bouton || !zones[0] || !zones[1] || !("IntersectionObserver" in window)) return;
  var visibles = [false, false];
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      visibles[zones.indexOf(e.target)] = e.isIntersecting;
    });
    bouton.hidden = visibles[0] || visibles[1];
  }, { threshold: [0, 0.15] });
  zones.forEach(function (z) { obs.observe(z); });
})();

/* Mesure : clics vers WhatsApp (Vercel Web Analytics) */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a && window.va) window.va('event', { name: 'whatsapp_click' });
  });
})();
