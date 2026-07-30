let isAnimating = false;

const heroes = [
  {
    name: "Vexea",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/vexea.png",
    description: "An Enchanter of the resistance.",
  },

  {
    name: "Anron",
    trait: "Wizard",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/anron.png",
    description: "A Wizard capable of magical attacks.",
  },

  {
    name: "Rowan",
    trait: "Survivalist",
    ability: "Regain 7 Heart tiles",
    image: "assets/images/heroes/rowan.png",
    description: "A Survivalist for the digital battlefield.",
  },

  {
    name: "Sakuro",
    trait: "Ninja",
    ability: "View and reorder top 3 Battle deck cards",
    image: "assets/images/heroes/sakuro.png",
    description: "A stealth Ninja avoiding attacks.",
  },

  {
    name: "Digit",
    trait: "Robot",
    ability: "Regain 3 Credit Coins",
    image: "assets/images/heroes/digit.png",
    description: "A Robot with Creative capabilities.",
  },

  {
    name: "Jasmine",
    trait: "Soldier",
    ability: "Renew either 2 Aerial Traps OR 1 Upgrade",
    image: "assets/images/heroes/jasmine.png",
    description: "A Soldier skilled in combat and strategy.",
  },

  {
    name: "Fury",
    trait: "Warrior",
    ability: "Renew either 2 Ground Traps OR 1 Upgrade",
    image: "assets/images/heroes/fury.png",
    description: "A strong Warrior fighting for justice.",
  },
  {
    name: "Maverick",
    trait: "Hunter",
    ability: "Renew either 2 Aquatic Traps OR 1 Upgrade",
    image: "assets/images/heroes/maverick.png",
    description: "A Hunter with exceptional tracking skills.",
  },
];

let currentHero = 0;

const dotsContainer = document.getElementById("carouselDots");
const name = document.getElementById("characterName");
const image = document.getElementById("characterImage");
const trait = document.getElementById("characterTrait");
const ability = document.getElementById("characterAbility");
const description = document.getElementById("characterDescription");
const card = document.getElementById("characterCard");

let touchStartX = 0;
let touchEndX = 0;

heroes.forEach((hero, index) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");

  if (index === 0) {
    dot.classList.add("active");
  }
  dot.setAttribute("aria-label", `View ${hero.name}`);

  dot.addEventListener("click", () => {
    currentHero = index;
    changeHero(currentHero);
  });
  dotsContainer.appendChild(dot);
});

let dots = document.querySelectorAll(".dot");

function displayHero(index) {
  function preloadHeroImages() {
    heroes.forEach((hero) => {
      const img = new Image();
      img.src = hero.image;
    });
  }
  const hero = heroes[index];
  image.src = hero.image;
  image.alt = hero.name;
  name.textContent = hero.name;
  trait.textContent = hero.trait;
  ability.textContent = hero.ability;
  description.textContent = hero.description;

  dots.forEach((dot) => {
    dot.classList.remove("active");
    dot.setAttribute("aria-selected", "false");
  });

  dots[index].classList.add("active");
  dots[index].setAttribute("aria-selected", "true");
}

displayHero(currentHero);

// Previous Button
document.getElementById("prevHero").addEventListener("click", previousHero);

function previousHero() {
  currentHero--;

  if (currentHero < 0) {
    currentHero = heroes.length - 1;
  }

  changeHero(currentHero);
}

// Next Button
document.getElementById("nextHero").addEventListener("click", nextHero);

function nextHero() {
  currentHero++;

  if (currentHero >= heroes.length) {
    currentHero = 0;
  }

  changeHero(currentHero);
}

function changeHero(index) {
  if (isAnimating) return;

  isAnimating = true;

  card.classList.add("is-changing");

  setTimeout(() => {
    displayHero(index);

    card.classList.remove("is-changing");

    isAnimating = false;
  }, 350);
}

// Next & Previous Mouse/Swipe
card.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
});

card.addEventListener("touchend", (event) => {
  touchEndX = event.changedTouches[0].clientX;

  handleSwipe();
});

function handleSwipe() {
  const swipeDistance = touchEndX - touchStartX;

  // Ignore tiny accidental movements
  if (Math.abs(swipeDistance) < 50) {
    return;
  }

  if (swipeDistance > 0) {
    previousHero();
  } else {
    nextHero();
  }
}

// Next & Previous Keyboard
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextHero();
  }

  if (event.key === "ArrowLeft") {
    previousHero();
  }
});
