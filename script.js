// Adresse qui reçoit les demandes : à remplacer par la tienne.
const CONTACT_EMAIL = "hugopayen.hc@gmail.com";

// Les boutons des formules pré-remplissent le formulaire.
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("plan").value = button.dataset.plan;
  });
});

// Le formulaire ouvre la messagerie du visiteur avec la demande déjà rédigée.
const form = document.getElementById("contact-form");
const errorBox = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const plan = form.elements.plan.value;

  const missing = [];
  if (!name) missing.push("ton nom");
  if (!email || !form.elements.email.checkValidity()) missing.push("un email valide");
  if (!message) missing.push("quelques lignes sur ton travail");

  if (missing.length) {
    errorBox.textContent = `Il manque ${missing.join(", ")}.`;
    errorBox.hidden = false;
    return;
  }
  errorBox.hidden = true;

  const subject = `Demande de portfolio : ${name}`;
  const body = `Nom : ${name}\nEmail : ${email}\nFormule : ${plan}\n\n${message}`;
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
