/* =========================================================
   WHAT'S NEW HORIZONTAL MARQUEE (HOVER / FOCUS / PAUSE)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.getElementById("whatsNewBar");
  const viewport = document.getElementById("whatsNewMarquee");
  const track = viewport?.querySelector(".gov-whatsnew-track");
  const primaryList = track?.querySelector(".gov-whatsnew-list");
  const toggleBtn = document.getElementById("whatsNewToggle");
  if (!bar || !viewport || !track || !primaryList) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isPaused = prefersReduced;

  if (!prefersReduced) {
    const clone = primaryList.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", "-1"));
    track.appendChild(clone);
  }

  const syncToggleUI = () => {
    viewport.classList.toggle("is-paused", isPaused);
    if (!toggleBtn) return;
    const icon = toggleBtn.querySelector("i");
    if (icon) icon.className = isPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
    toggleBtn.setAttribute("aria-pressed", String(isPaused));
    toggleBtn.setAttribute("aria-label", isPaused ? "Play What's New marquee" : "Pause What's New marquee");
    toggleBtn.setAttribute("title", isPaused ? "Play" : "Pause");
  };

  syncToggleUI();

  toggleBtn?.addEventListener("click", () => {
    isPaused = !isPaused;
    syncToggleUI();
  });
});
