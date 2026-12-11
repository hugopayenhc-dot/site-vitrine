// Les boutons des formules pré-remplissent le formulaire.
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("plan").value = button.dataset.plan;
  });
});

// Le formulaire est envoyé à Netlify Forms : les demandes arrivent dans
// le tableau de bord Netlify et par email, sans rien installer chez le visiteur.
const CONTACT_EMAIL = "hugopayen.hc@gmail.com";
const form = document.getElementById("contact-form");
const errorBox = document.getElementById("form-error");
const successBox = document.getElementById("form-success");
const submitButton = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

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

  submitButton.disabled = true;
  submitButton.textContent = "Envoi en cours…";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    form.reset();
    successBox.textContent = `Merci ${name.split(" ")[0]}, ta demande est bien envoyée. Je te réponds sous 48 heures à ${email}.`;
    successBox.hidden = false;
    submitButton.textContent = "Demande envoyée";
  } catch {
    errorBox.textContent = "";
    errorBox.append(
      "L’envoi n’a pas fonctionné. Réessaie dans un instant, ou écris-moi directement à ",
      Object.assign(document.createElement("a"), { href: `mailto:${CONTACT_EMAIL}`, textContent: CONTACT_EMAIL }),
      "."
    );
    errorBox.hidden = false;
    submitButton.disabled = false;
    submitButton.textContent = "Envoyer ma demande";
  }
});
