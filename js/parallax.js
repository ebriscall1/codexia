const parallaxLayers = document.querySelectorAll("[data-speed]");

function updateParallax() {
  const scrollY = window.scrollY;

  parallaxLayers.forEach((layer) => {
    const speed = Number(layer.dataset.speed);
    const parentSection = layer.closest("section");

    if (!parentSection) return;

    // Track exactly where the section's top boundary sits relative to the viewport window
    const rect = parentSection.getBoundingClientRect();

    // Calculate the movement based on the section's position inside the window
    const translateY = rect.top * speed;

    // Apply the inline transform style directly to ensure no SCSS variable errors
    layer.style.transform = `translateY(${translateY}px)`;
  });
}

window.addEventListener("scroll", updateParallax);

updateParallax();
