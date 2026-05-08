const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

// Footer year
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggleBtn = $("[data-nav-toggle]");
const navLinks = $("[data-nav-links]");
if (toggleBtn && navLinks) {
  const setExpanded = (val) => toggleBtn.setAttribute("aria-expanded", String(val));

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    setExpanded(isOpen);
  });

  // Close menu on link click
  $$(".nav-link", navLinks).forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      setExpanded(false);
    });
  });
}

// Smooth section reveal
const revealEls = $$("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => io.observe(el));
}

// Contact form (dummy submit)
const form = $("#contactForm");
if (form) {
  const note = form.querySelector(".form-note");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get("name") || "").toString().trim();

    if (note) {
      note.textContent = name
        ? `Thanks, ${name}! (Dummy) This form is not connected yet.`
        : "Thanks! (Dummy) This form is not connected yet.";
    }

    form.reset();
  });
}

