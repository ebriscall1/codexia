const dots = document.querySelectorAll(".dot");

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
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/anron.png",
    description: "A Wizard capable of magical attacks.",
  },

  {
    name: "Rowan",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/rowan.png",
    description: "A Survivalist for the digital battlefield.",
  },

  {
    name: "Sakuro",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/sakuro.png",
    description: "A stealth Ninja avoiding attacks.",
  },

  {
    name: "Digit",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/digit.png",
    description: "A Robot with Creative capabilities.",
  },

  {
    name: "Jasmine",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/jasmine.png",
    description: "A Soldier skilled in combat and strategy.",
  },

  {
    name: "Fury",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/fury.png",
    description: "A strong Warrior fighting for justice.",
  },
  {
    name: "Maverick",
    trait: "Enchanter",
    ability: "Renew either 1 Spirit OR 1 Spell",
    image: "assets/images/heroes/maverick.png",
    description: "A Hunter with exceptional tracking skills.",
  },
];

let currentHero = 0;

const name = document.getElementById("characterName");
const image = document.getElementById("characterImage");
const trait = document.getElementById("characterTrait");
const ability = document.getElementById("characterAbility");
const description = document.getElementById("characterDescription");
const card = document.getElementById("characterCard");

function displayHero(index) {
  const hero = heroes[index];
  image.src = hero.image;
  image.alt = hero.name;
  name.textContent = hero.name;
  trait.textContent = hero.trait;
  ability.textContent = hero.ability;
  description.textContent = hero.description;

  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  dots[index].classList.add("active");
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
  card.classList.add("is-changing");

  setTimeout(() => {
    displayHero(index);

    card.classList.remove("is-changing");
  }, 350);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextHero();
  }

  if (event.key === "ArrowLeft") {
    prevHero();
  }
});
