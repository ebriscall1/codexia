// Mobile Navigation

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");

  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.innerHTML = isOpen ? "✕" : "☰";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");

    navToggle.setAttribute("aria-expanded", "false");

    navToggle.innerHTML = "☰";
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1000) {
    nav.classList.remove("is-open");

    navToggle.innerHTML = "☰";

    navToggle.setAttribute("aria-expanded", false);
  }
});

// Active Navigation
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  let currentSection = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;

    if (window.scrollY >= top && window.scrollY < top + height) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();
