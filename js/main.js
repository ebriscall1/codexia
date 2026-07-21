const scene = document.querySelector(".hero__scene");
const layers = document.querySelectorAll("[data-depth]");

window.addEventListener("mousemove", (event) => {

    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    layers.forEach(layer => {
    const depth = layer.dataset.depth;
    const moveX = x * depth * 12;
    const moveY = y * depth * 12;
    layer.style.transform =
        `translate(${moveX}px, ${moveY}px)`;

});

});