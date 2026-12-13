const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const checkoutButtons = document.querySelectorAll(".checkout-button");
const checkoutStatus = document.querySelector(".checkout-status");

checkoutButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const checkoutUrl = window.SITE_CONFIG?.hotmartCheckoutUrl?.trim();

    if (checkoutUrl) {
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const whatsapp = window.SITE_CONFIG?.whatsappNumber?.replace(/\D/g, "");
    if (whatsapp) {
      const message = encodeURIComponent(window.SITE_CONFIG.whatsappMessage || "");
      window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank", "noopener,noreferrer");
      return;
    }

    if (checkoutStatus) {
      checkoutStatus.textContent = "Link de compra disponível após a configuração da Hotmart.";
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
