// Configura aquí el número comercial público, con código de país y solo dígitos.
// Deja el valor vacío mientras el número no esté confirmado.
const whatsappNumber = "";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-navigation");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

const whatsappButton = document.querySelector("#whatsapp-button");
const cleanWhatsappNumber = whatsappNumber.replace(/\D/g, "");
const hasValidWhatsappNumber = /^\d{8,15}$/.test(cleanWhatsappNumber);

if (whatsappButton && hasValidWhatsappNumber) {
  const whatsappLink = document.createElement("a");
  whatsappLink.className = whatsappButton.className;
  whatsappLink.href = "https://wa.me/" + cleanWhatsappNumber;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
  whatsappLink.setAttribute("aria-describedby", "whatsapp-note");
  whatsappLink.innerHTML = 'Escribir por WhatsApp <span aria-hidden="true">↗</span>';
  whatsappButton.replaceWith(whatsappLink);

  const note = document.querySelector("#whatsapp-note");
  if (note) note.textContent = "Se abrirá WhatsApp para iniciar la conversación.";
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
