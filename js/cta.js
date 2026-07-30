//Submitting Email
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

//Copying Email Address
document.getElementById("copy-btn").addEventListener("click", function () {
  const emailText = document.getElementById("email-text").innerText;
  const btn = this;
  const iconPath = document.getElementById("icon-path");
  const iconRect = document.getElementById("icon-rect");

  navigator.clipboard
    .writeText(emailText)
    .then(() => {
      // 1. Add success class for green coloring
      btn.classList.add("success");

      // 2. Hide the clipboard top piece and transform the main path into a checkmark
      iconRect.style.display = "none";
      iconPath.setAttribute("d", "M20 6L9 17l-5-5");

      // 3. Revert back to the original clipboard icon after 2 seconds
      setTimeout(() => {
        btn.classList.remove("success");
        iconRect.style.display = "block";
        iconPath.setAttribute(
          "d",
          "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        );
      }, 2000);
    })
    .catch((err) => {
      console.error("Failed to copy: ", err);
    });
});
