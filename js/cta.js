// Submit Email
const defaultContent = document.getElementById("defaultContent");
const form = document.querySelector(".cta__form");
const ctaCard = document.getElementById("ctaCard");
const success = document.getElementById("successMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  ctaCard.classList.add("is-submitting");

  const data = new FormData(form);

  try {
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

        requestAnimationFrame(() => {
          success.classList.add("is-visible");
        });
      }, 350);
    } else {
      ctaCard.classList.remove("is-submitting");
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    ctaCard.classList.remove("is-submitting");
    console.error("Submission failed:", error);
    alert("Unable to connect. Please check your internet connection and try again.");
  }
});

// Copy Email Address
const copyButton = document.getElementById("copy-btn");
const emailText = document.getElementById("email-text");
const iconPath = document.getElementById("icon-path");
const iconRect = document.getElementById("icon-rect");

copyButton.addEventListener("click", async (event) => {
  const btn = event.currentTarget;

  try {
    await navigator.clipboard.writeText(emailText.innerText);

    btn.classList.add("success");

    iconRect.style.display = "none";
    iconPath.setAttribute("d", "M20 6L9 17l-5-5");

    setTimeout(() => {
      btn.classList.remove("success");

      iconRect.style.display = "block";

      iconPath.setAttribute(
        "d",
        "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      );
    }, 2000);
  } catch (error) {
    console.error("Failed to copy:", error);
  }
});