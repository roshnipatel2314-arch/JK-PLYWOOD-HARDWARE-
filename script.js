const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) return;

  const formData = new FormData(enquiryForm);
  const name = formData.get("customerName").trim();
  const phone = formData.get("customerPhone").trim();
  const interest = formData.get("interest");
  const message = formData.get("message").trim();

  const whatsappMessage = [
    "Hello JK Plywood & Hardwares,",
    "",
    "I would like to make an enquiry.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Interested in: ${interest}`,
    message ? `Project details: ${message}` : ""
  ].filter(Boolean).join("\n");

  const whatsappURL = `https://wa.me/916264622253?text=${encodeURIComponent(whatsappMessage)}`;
  formStatus.textContent = "Opening WhatsApp with your enquiry details…";
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
