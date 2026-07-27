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
