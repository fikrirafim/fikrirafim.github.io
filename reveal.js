
/* =========================================================
   SCROLL REVEAL
   Supports static and dynamically generated elements.
   ========================================================= */

(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealElements = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

    document.querySelectorAll(".gallery-item").forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  function observeRevealElements(root = document) {
    root.querySelectorAll(".reveal").forEach((element) => {
      if (element.dataset.revealObserved === "true") return;

      element.dataset.revealObserved = "true";
      observer.observe(element);
    });
  }

  observeRevealElements();

  /* Watch elements injected by gallery.js and games.js */
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType !== Node.ELEMENT_NODE) return;

        if (node.matches?.(".reveal")) {
          observeRevealElements(node.parentElement || document);
        } else {
          observeRevealElements(node);
        }
      });
    });
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
})();
