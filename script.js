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

checkoutButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const checkoutUrl = window.SITE_CONFIG?.hotmartCheckoutUrl?.trim();
    const checkoutStatus = button.closest(".bonus-promo")?.querySelector(".promo-checkout-status")
      || document.querySelector(".checkout-status");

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

const finePointer = window.matchMedia("(pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(
    ".hero-copy, .hero-visual, .section-heading, .audience-card, .pain-photo, .pain-copy, .module-grid article, .bonus-card, .bonus-promo, .about-photo-frame, .about-grid > div:last-child, .offer-card, .faq-layout > div",
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
  );

  document.body.classList.add("scroll-reveal-enabled");
  revealItems.forEach((item, index) => {
    item.classList.add("scroll-reveal");
    item.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
    revealObserver.observe(item);
  });
}

if (!reducedMotion) {
  document.querySelector(".promo-cta")?.classList.add("pulse-enabled");
}

if (finePointer && !reducedMotion) {
  const ring = document.createElement("div");
  const dot = document.createElement("div");
  ring.className = "cursor-ring";
  dot.className = "cursor-dot";
  document.body.append(ring, dot);

  const trailColors = ["#ff7623", "#2868a0", "#91c86f", "#ffd33b", "#eb3f85", "#8b5de0"];
  const trail = Array.from({ length: 7 }, (_, index) => {
    const element = document.createElement("div");
    element.className = "cursor-trail";
    element.style.background = trailColors[index % trailColors.length];
    element.style.transform = "scale(0)";
    document.body.appendChild(element);
    return { element, x: 0, y: 0 };
  });

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  });

  document.querySelectorAll("a, button, summary").forEach((element) => {
    element.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    element.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });

  const animateCursor = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    let previousX = mouseX;
    let previousY = mouseY;
    trail.forEach((point, index) => {
      point.x += (previousX - point.x) * (0.24 - index * 0.012);
      point.y += (previousY - point.y) * (0.24 - index * 0.012);
      const scale = Math.max(0.25, 1 - index * 0.1);
      point.element.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) scale(${scale})`;
      previousX = point.x;
      previousY = point.y;
    });

    requestAnimationFrame(animateCursor);
  };
  animateCursor();
}
