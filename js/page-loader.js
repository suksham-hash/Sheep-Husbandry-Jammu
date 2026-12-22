/* ---------- PAGE LOADER ---------- */
/* Hides the full-page spinner overlay once the page (including images) is fully loaded */
window.addEventListener("load", () => {
  const loader = document.getElementById("govPageLoader");
  if (loader) {
    loader.classList.add("hidden");
    setTimeout(() => loader.remove(), 350);
  }
});
