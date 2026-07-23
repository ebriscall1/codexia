const dots = document.querySelectorAll(".dot");

const heroes = [
  {
    name: "Vexea",
    image: "assets/images/heroes/vexea.png",
    description: "Master tactician and leader of the resistance.",
  },

  {
    name: "Anron",
    image: "assets/images/heroes/anron.png",
    description:
      "A heavily armoured defender capable of withstanding enormous attacks.",
  },

  {
    name: "Rowan",
    image: "assets/images/heroes/rowan.png",
    description: "A stealth expert who manipulates the digital battlefield.",
  },

  {
    name: "Sakuro",
    image: "assets/images/heroes/sakuro.png",
    description:
      "A heavily armoured defender capable of withstanding enormous attacks.",
  },

  {
    name: "Digit",
    image: "assets/images/heroes/digit.png",
    description: "A stealth expert who manipulates the digital battlefield.",
  },

  {
    name: "Jasmine",
    image: "assets/images/heroes/jasmine.png",
    description:
      "A heavily armoured defender capable of withstanding enormous attacks.",
  },

  {
    name: "Fury",
    image: "assets/images/heroes/fury.png",
    description: "A stealth expert who manipulates the digital battlefield.",
  },
  {
    name: "Maverick",
    image: "assets/images/heroes/maverick.png",
    description: "A stealth expert who manipulates the digital battlefield.",
  },
];

let currentHero = 0;

const image = document.getElementById("characterImage");
const name = document.getElementById("characterName");
const description = document.getElementById("characterDescription");
const card = document.getElementById("characterCard");

function displayHero(index) {
  const hero = heroes[index];
  image.src = hero.image;
  image.alt = hero.name;
  name.textContent = hero.name;
  description.textContent = hero.description;

  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  dots[index].classList.add("active");
}

// Previous Button
document.getElementById("prevHero").addEventListener("click", () => {
  currentHero--;

  if (currentHero < 0) {
    currentHero = heroes.length - 1;
  }

  changeHero(currentHero);
});

changeHero(currentHero);

// Next Button
document.getElementById("nextHero").addEventListener("click", () => {
  currentHero++;

  if (currentHero >= heroes.length) {
    currentHero = 0;
  }

  changeHero(currentHero);
});

function changeHero(index) {
  card.classList.add("is-changing");

  setTimeout(() => {
    displayHero(index);

    card.classList.remove("is-changing");
  }, 350);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    document.getElementById("nextHero").click();
  }

  if (event.key === "ArrowLeft") {
    document.getElementById("prevHero").click();
  }
});
