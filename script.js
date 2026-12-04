
/* =========================================================
   NAVIGATION
   ========================================================= */

function toggleMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("navDrawer");

  if (!toggle || !drawer) return;

  const isOpen = drawer.classList.toggle("open");

  toggle.classList.toggle("active", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
}

function closeMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("navDrawer");

  if (toggle) {
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (drawer) drawer.classList.remove("open");

  document.body.classList.remove("menu-open");
}

/* Compatibility helpers */
function goToGallery(project) {
  window.location.href = `gallery.html?project=${encodeURIComponent(project)}`;
}

function goToGame(game) {
  window.location.href = `games.html?game=${encodeURIComponent(game)}`;
}

/* Close mobile menu with Escape */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

/* =========================================================
   CONTACT FORM — FORMSPREE
   ========================================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(".submit-btn");
    const status = document.getElementById("formStatus");

    const originalButtonContent = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.innerHTML = "<span>SENDING...</span><span>↗</span>";

    status.textContent = "";
    status.classList.remove("error");

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        status.textContent = "Message sent successfully. Thank you!";
        contactForm.reset();
      } else {
        const result = await response.json().catch(() => null);
        const message =
          result?.errors?.map((error) => error.message).join(", ") ||
          "Something went wrong. Please try again.";

        status.textContent = message;
        status.classList.add("error");
      }
    } catch (error) {
      status.textContent =
        "Unable to send your message. Please check your connection.";
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonContent;
    }
  });
}
