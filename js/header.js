(() => {
  let headerInitialized = false;

  const initGovHeader = () => {
    if (headerInitialized) return;
    if (!document.querySelector(".gov-header")) return;
    headerInitialized = true;

    /* 1. Sync hamburger & More icons with Bootstrap Collapse */
    const syncToggleIcon = (collapseId, btnId) => {
      const collapseEl = document.getElementById(collapseId);
      const btnIcon = document.querySelector(`#${btnId} i`);
      if (!collapseEl || !btnIcon) return;

      collapseEl.addEventListener("show.bs.collapse", () => {
        btnIcon.className = "bi bi-x-lg";
      });
      collapseEl.addEventListener("hide.bs.collapse", () => {
        btnIcon.className = "bi bi-list";
      });
    };

    syncToggleIcon("mainNavCollapse", "mobileMenuToggle");
    syncToggleIcon("moreMenuDrawer", "moreMenuBtn");

    /* 2. Keep ALL dropdowns open when clicking non-toggle items inside them */
    document.querySelectorAll(".dropdown-menu").forEach((menu) => {
      menu.addEventListener("click", (e) => {
        if (!e.target.closest('[data-bs-toggle="dropdown"]')) {
          e.stopPropagation();
        }
      });
    });

    /* 3. GOI Search auto-focus + outside click / Escape close */
    const goiSearchBox = document.getElementById("goiSearchBox");
    const goiSearchInput = document.getElementById("goiSearchInput");
    const searchBtn = document.getElementById("searchToggleBtn");

    if (goiSearchBox) {
      goiSearchBox.addEventListener("shown.bs.collapse", () => {
        goiSearchInput?.focus();
      });

      const closeSearch = () => {
        if (goiSearchBox.classList.contains("show") && typeof bootstrap !== "undefined") {
          bootstrap.Collapse.getOrCreateInstance(goiSearchBox).hide();
        }
      };

      document.addEventListener("click", (e) => {
        if (
          goiSearchBox.classList.contains("show") &&
          !goiSearchBox.contains(e.target) &&
          !(searchBtn && searchBtn.contains(e.target))
        ) {
          closeSearch();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeSearch();
      });
    }

    /* 4. GIGW Accessibility: Font Size (A+ / A / A-) */
    const DEFAULT_FONT = 16;
    const MIN_FONT = 13;
    const MAX_FONT = 20;
    let currentFontSize = Number(localStorage.getItem("govFontSize")) || DEFAULT_FONT;

    const applyFontSize = (size) => {
      document.documentElement.style.fontSize = `${size}px`;
      localStorage.setItem("govFontSize", String(size));
    };

    applyFontSize(currentFontSize);

    document.querySelectorAll("[data-font]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const action = btn.dataset.font;
        if (action === "increase" && currentFontSize < MAX_FONT) currentFontSize += 1;
        if (action === "decrease" && currentFontSize > MIN_FONT) currentFontSize -= 1;
        if (action === "reset") currentFontSize = DEFAULT_FONT;
        applyFontSize(currentFontSize);
      });
    });

    /* 5. Single High Contrast / Standard Contrast Toggle + Emblem & Swachh Image Swap */
    const contrastBtn = document.getElementById("contrastToggleBtn");
    const contrastImgs = document.querySelectorAll("img[data-contrast-src]");

    const applyContrastMode = (isHigh) => {
      document.body.classList.toggle("high-contrast", isHigh);
      localStorage.setItem("govContrast", isHigh ? "high" : "normal");

      if (contrastBtn) {
        const label = isHigh ? "Standard Contrast" : "High Contrast";
        contrastBtn.setAttribute("title", label);
        contrastBtn.setAttribute("aria-label", label);
        contrastBtn.setAttribute("aria-pressed", String(isHigh));
      }

      contrastImgs.forEach((img) => {
        const normalSrc = img.dataset.normalSrc || img.getAttribute("src");
        const contrastSrc = img.dataset.contrastSrc;
        if (contrastSrc) {
          img.setAttribute("src", isHigh ? contrastSrc : normalSrc);
        }
      });
    };

    applyContrastMode(localStorage.getItem("govContrast") === "high");

    if (contrastBtn) {
      contrastBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const nextState = !document.body.classList.contains("high-contrast");
        applyContrastMode(nextState);
      });
    }

    /* 6. Language Switcher (English / Hindi / Urdu via window.govI18n) */
    const langSelect = document.getElementById("langSelect");
    if (langSelect) {
      const savedLang = localStorage.getItem("govLang");
      if (savedLang && ["en", "hi", "ur"].includes(savedLang)) {
        langSelect.value = savedLang;
        if (window.govI18n && savedLang !== "en") {
          window.govI18n.applyLanguage(savedLang);
        }
      }

      langSelect.addEventListener("change", () => {
        if (window.govI18n) {
          window.govI18n.applyLanguage(langSelect.value);
        }
      });
    }

    /* 7. GIGW Keyboard MegaMenu & Utility Dropdown Accessibility (Focus-open & Escape return) */
    if (typeof bootstrap !== "undefined") {
      document.querySelectorAll(".gov-utilities .dropdown, .gov-navbar .dropdown, .gov-more-drawer .dropdown, .gov-navbar .gov-subdropdown").forEach((dropLi) => {
        const toggle = dropLi.querySelector(':scope > [data-bs-toggle="dropdown"]');
        if (!toggle) return;

        dropLi.addEventListener("focusin", () => {
          if (window.innerWidth >= 992) {
            bootstrap.Dropdown.getOrCreateInstance(toggle).show();
          }
        });

        dropLi.addEventListener("focusout", (e) => {
          if (window.innerWidth >= 992 && !dropLi.contains(e.relatedTarget)) {
            bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
          }
        });

        dropLi.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
            toggle.focus();
          }
        });
      });
    }
  };

  window.initGovHeader = initGovHeader;
  document.addEventListener("DOMContentLoaded", initGovHeader);
})();
