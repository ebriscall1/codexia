const parallaxLayers = document.querySelectorAll("[data-speed]");

function updateParallax() {
  const scrollY = window.scrollY;

  parallaxLayers.forEach((layer) => {
    const speed = Number(layer.dataset.speed);
    const translateY = scrollY * speed;

    layer.style.transform = `translateY(${translateY}px)`;
  });
}

window.addEventListener("scroll", updateParallax);

updateParallax();
