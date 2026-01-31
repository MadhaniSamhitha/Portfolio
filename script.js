// NAVIGATION TOGGLE (MOBILE MENU)
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });
}

// THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

if (themeToggle && themeIcon) {
  const currentTheme = localStorage.getItem("theme") || "dark";
  if (currentTheme === "light") {
    body.classList.add("light-theme");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    if (body.classList.contains("light-theme")) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      localStorage.setItem("theme", "light");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      localStorage.setItem("theme", "dark");
    }
  });
}

// NAVBAR BACKGROUND ON SCROLL
window.addEventListener("scroll", function () {
  const nav = document.querySelector("header");
  if (!nav) return;
  const isLightTheme = body && body.classList.contains("light-theme");

  if (window.scrollY > 50) {
    if (isLightTheme) {
      nav.style.background = "rgba(245, 245, 245, 0.98)";
    } else {
      nav.style.background = "rgba(10, 10, 15, 0.98)";
    }
    nav.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.3)";
  } else {
    if (isLightTheme) {
      nav.style.background = "rgba(245, 245, 245, 0.9)";
    } else {
      nav.style.background = "rgba(10, 10, 15, 0.9)";
    }
    nav.style.boxShadow = "none";
  }
});

// SMOOTH SCROLL FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  });
});

// ACTIVE NAVIGATION LINK HIGHLIGHTING
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a");
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// FORM SUBMISSION HANDLER
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const submitBtn = this.querySelector(".submit-btn");
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.style.opacity = "0.7";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = "Message Sent!";
      submitBtn.style.background = "#00ff88";

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = "";
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;
        contactForm.reset();
      }, 2000);
    }, 1000);
  });
}

// CERTIFICATE - Click to view (opens link in new tab or image in modal)
const certModal = document.getElementById("certModal");
const certModalImage = document.getElementById("certModalImage");
const certModalTitle = document.getElementById("certModalTitle");

function openCertModal(imageSrc, title) {
  if (certModal && certModalImage && certModalTitle) {
    certModalImage.src = imageSrc;
    certModalImage.alt = title + " Certificate";
    certModalTitle.textContent = title;
    certModal.classList.add("active");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeCertModal() {
  if (certModal) {
    certModal.classList.remove("active");
    certModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

document.querySelectorAll(".cert-card[data-cert-link]").forEach((card) => {
  card.addEventListener("click", () => {
    const link = card.getAttribute("data-cert-link");
    if (link) window.open(link, "_blank", "noopener,noreferrer");
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const link = card.getAttribute("data-cert-link");
      if (link) window.open(link, "_blank", "noopener,noreferrer");
    }
  });
});

document.querySelectorAll(".cert-card[data-cert-image]").forEach((card) => {
  card.addEventListener("click", () => {
    const imageSrc = card.getAttribute("data-cert-image");
    const title = card.querySelector("h3")?.textContent || "Certificate";
    if (imageSrc) openCertModal(imageSrc, title);
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const imageSrc = card.getAttribute("data-cert-image");
      const title = card.querySelector("h3")?.textContent || "Certificate";
      if (imageSrc) openCertModal(imageSrc, title);
    }
  });
});

if (certModal) {
  certModal.querySelector(".cert-modal-close")?.addEventListener("click", closeCertModal);
  certModal.querySelector(".cert-modal-overlay")?.addEventListener("click", closeCertModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal.classList.contains("active")) closeCertModal();
  });
}
