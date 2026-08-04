const parallaxLayers = document.querySelectorAll("[data-speed]");

function updateParallax() {
  parallaxLayers.forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed);

    const section = layer.closest("section");

    if (!section) return;

    // Track exactly where the section's top boundary sits relative to the viewport window
    const rect = section.getBoundingClientRect();

    // Move the layer based on its section position
    layer.style.transform = `translateY(${rect.top * speed}px)`;
  });
}

let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateParallax();
      ticking = false;
    });

    ticking = true;
  }
});

updateParallax();
