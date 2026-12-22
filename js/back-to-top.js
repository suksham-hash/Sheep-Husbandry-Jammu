(() => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "gov-back-to-top";
  btn.innerHTML = '<i class="bi bi-arrow-up" aria-hidden="true"></i>';
  btn.setAttribute("aria-label", "Back to top");
  btn.setAttribute("title", "Back to top");
  document.body.appendChild(btn);

  let ticking = false;

  const updateVisibility = () => {
    if (window.scrollY > 200) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateVisibility);
      ticking = true;
    }
  });

  btn.addEventListener("click", () => {
    btn.classList.remove("show");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateVisibility();
})();
