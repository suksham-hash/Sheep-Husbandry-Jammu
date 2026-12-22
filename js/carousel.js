document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. HERO BANNER SLIDER (#bannerSlider — Bootstrap 5 Carousel)
     ========================================================= */
  const initBannerSlider = () => {
    const slider = document.getElementById("bannerSlider");
    const playPauseBtn = slider?.querySelector(".slider-playpause");
    if (!slider || typeof bootstrap === "undefined") return;

    const bsCarousel = bootstrap.Carousel.getOrCreateInstance(slider);
    let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const syncPlayPauseUI = () => {
      if (!playPauseBtn) return;
      const icon = playPauseBtn.querySelector("i");
      if (icon) icon.className = isPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
      playPauseBtn.setAttribute("aria-label", isPaused ? "Play banner carousel" : "Pause banner carousel");
      playPauseBtn.setAttribute("title", isPaused ? "Play" : "Pause");
      playPauseBtn.setAttribute("aria-pressed", String(isPaused));
    };

    if (isPaused) bsCarousel.pause();
    syncPlayPauseUI();

    playPauseBtn?.addEventListener("click", () => {
      isPaused = !isPaused;
      isPaused ? bsCarousel.pause() : bsCarousel.cycle();
      syncPlayPauseUI();
    });
  };

  /* =========================================================
     2. GOVERNMENT PORTALS LOGO CAROUSEL (#flexCarousel)
     ========================================================= */
  const initLogoCarousel = () => {
    const carousel = document.getElementById("flexCarousel");
    if (!carousel) return;

    const track = carousel.querySelector(".slides");
    const items = Array.from(track ? track.children : []);
    if (!track || items.length === 0) return;

    const viewport = document.createElement("div");
    viewport.className = "flex-viewport";
    track.parentNode.insertBefore(viewport, track);
    viewport.appendChild(track);

    const prevBtn = carousel.querySelector(".flex-prev");
    const nextBtn = carousel.querySelector(".flex-next");
    const playPauseBtn = carousel.querySelector(".flex-pauseplay");

    let currentIndex = 0;
    let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = null;
    const INTERVAL_MS = 4500;

    const getVisibleCount = () => {
      const w = window.innerWidth;
      if (w < 440) return 1;
      if (w < 576) return 2;
      if (w < 768) return 3;
      if (w < 992) return 4;
      return 5;
    };

    const getMaxIndex = () => Math.max(0, items.length - getVisibleCount());

    const updatePosition = () => {
      const visible = getVisibleCount();
      const pct = 100 / visible;
      const maxIdx = Math.max(0, items.length - visible);
      currentIndex = Math.min(Math.max(0, currentIndex), maxIdx);
      track.style.transform = `translateX(-${currentIndex * pct}%)`;

      const hasOverflow = maxIdx > 0;
      if (prevBtn) prevBtn.hidden = !hasOverflow;
      if (nextBtn) nextBtn.hidden = !hasOverflow;
      if (playPauseBtn) playPauseBtn.hidden = !hasOverflow;
    };

    const updateLayout = () => {
      const pct = 100 / getVisibleCount();
      items.forEach((li) => (li.style.width = `${pct}%`));
      updatePosition();
    };

    const goPrev = () => {
      const maxIdx = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIdx : currentIndex - 1;
      updatePosition();
    };

    const goNext = () => {
      const maxIdx = getMaxIndex();
      currentIndex = currentIndex >= maxIdx ? 0 : currentIndex + 1;
      updatePosition();
    };

    const syncPlayPauseUI = () => {
      if (!playPauseBtn) return;
      const icon = playPauseBtn.querySelector("i");
      if (icon) icon.className = isPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
      playPauseBtn.setAttribute("aria-label", isPaused ? "Play government portals carousel" : "Pause government portals carousel");
      playPauseBtn.setAttribute("title", isPaused ? "Play" : "Pause");
      playPauseBtn.setAttribute("aria-pressed", String(isPaused));
    };

    const stopAutoPlay = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const restartAutoPlay = () => {
      stopAutoPlay();
      if (!isPaused && getMaxIndex() > 0) {
        timer = setInterval(goNext, INTERVAL_MS);
      }
    };

    prevBtn?.addEventListener("click", () => {
      goPrev();
      restartAutoPlay();
    });

    nextBtn?.addEventListener("click", () => {
      goNext();
      restartAutoPlay();
    });

    playPauseBtn?.addEventListener("click", () => {
      isPaused = !isPaused;
      syncPlayPauseUI();
      restartAutoPlay();
    });

    items.forEach((li, idx) => {
      li.addEventListener("focusin", () => {
        const visible = getVisibleCount();
        if (idx < currentIndex) {
          currentIndex = idx;
          updatePosition();
        } else if (idx >= currentIndex + visible) {
          currentIndex = idx - visible + 1;
          updatePosition();
        }
      });
    });

    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", restartAutoPlay);
    carousel.addEventListener("focusin", stopAutoPlay);
    carousel.addEventListener("focusout", (e) => {
      if (!carousel.contains(e.relatedTarget)) restartAutoPlay();
    });

    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
        restartAutoPlay();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
        restartAutoPlay();
      }
    });

    window.addEventListener("resize", updateLayout);
    updateLayout();
    syncPlayPauseUI();
    restartAutoPlay();
  };

  initBannerSlider();
  initLogoCarousel();
});
