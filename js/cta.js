const defaultContent = document.getElementById("defaultContent");
const form = document.querySelector(".cta__form");
const ctaCard = document.getElementById("ctaCard");
const success = document.getElementById("successMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  ctaCard.classList.add("is-submitting");
  const data = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
      Accept: "application/json",
    },
  });

  if (response.ok) {
    defaultContent.classList.add("is-hidden");

    setTimeout(() => {
      ctaCard.classList.remove("is-submitting");
      defaultContent.hidden = true;

      success.hidden = false;
      setTimeout(() => {
        success.classList.add("is-visible");
      }, 20);
    }, 350);
  }
});
