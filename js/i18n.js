/* =========================================================
   GOOGLE TRANSLATE INTEGRATION (EN DEFAULT / HI / UR)
   - Uses official Google Translate Website Element (no hardcoded JSON).
   - Default language: English (en); translates to Hindi (hi) / Urdu (ur) on click.
   - Preserves .gov-identity, #logo & #langSelect untouched via .notranslate.
   ========================================================= */
(() => {
  const STORAGE_KEY = "govLang";
  const SUPPORTED = ["en", "hi", "ur"];
  const NO_TRANS_SELECTORS = ".gov-identity, #logo, #langSelect, .gov-lang-select, code, pre";

  let activeLang = "en";
  let pendingLang = null;
  let scriptRequested = false;

  const getSavedLang = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : "en";
  };

  const setGoogTransCookie = (lang) => {
    if (window.location.protocol === "file:") return;
    const host = window.location.hostname;
    if (lang === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      if (host) {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`;
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
      }
      return;
    }
    const val = `/en/${lang}`;
    document.cookie = `googtrans=${val}; path=/`;
    if (host) {
      document.cookie = `googtrans=${val}; path=/; domain=${host}`;
    }
  };

  const markNoTranslate = () => {
    document.querySelectorAll(NO_TRANS_SELECTORS).forEach((el) => {
      el.classList.add("notranslate");
      el.setAttribute("translate", "no");
    });
  };

  const applyDirection = (lang) => {
    const isUrdu = lang === "ur";
    document.documentElement.setAttribute("lang", lang);
    document.body.dataset.siteLang = lang;

    /* Keep header, identity, #logo, marquee viewport & sliders LTR */
    document.querySelectorAll(".gov-header, .banner-wrapper, .gov-whatsnew-viewport, .carousel-wrapper").forEach((el) => {
      el.setAttribute("dir", "ltr");
    });

    document.querySelectorAll(".gov-whatsnew-bar, .gov-welcome-section, .gov-charter-section, .gov-gallery-section, .gov-subpage-main, .gov-breadcrumb-bar, .gov-footer-bottom").forEach((el) => {
      if (!el.classList.contains("gov-whatsnew-viewport")) {
        el.setAttribute("dir", isUrdu ? "rtl" : "ltr");
      }
    });
  };

  const triggerGoogleCombo = (lang, attempts = 0) => {
    const combo = document.querySelector(".goog-te-combo");
    if (!combo) {
      if (attempts < 40) {
        setTimeout(() => triggerGoogleCombo(lang, attempts + 1), 150);
      }
      return;
    }
    if (combo.value !== lang) {
      combo.value = lang;
      combo.dispatchEvent(new Event("change"));
    }
  };

  const ensureGoogleTranslateScript = () => {
    if (!document.getElementById("google_translate_element") && document.body) {
      const container = document.createElement("div");
      container.id = "google_translate_element";
      container.className = "visually-hidden notranslate";
      container.setAttribute("aria-hidden", "true");
      document.body.appendChild(container);
    }

    if (scriptRequested) return;
    scriptRequested = true;

    window.govGoogleTranslateInit = () => {
      if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi,ur",
          autoDisplay: false
        },
        "google_translate_element"
      );

      if (pendingLang && pendingLang !== "en") {
        const target = pendingLang;
        pendingLang = null;
        triggerGoogleCombo(target);
      }
    };

    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=govGoogleTranslateInit";
    script.async = true;
    script.onerror = () => {
      scriptRequested = false;
    };
    document.head.appendChild(script);
  };

  const applyLanguage = (lang) => {
    const target = SUPPORTED.includes(lang) ? lang : "en";
    activeLang = target;
    localStorage.setItem(STORAGE_KEY, target);
    markNoTranslate();
    applyDirection(target);

    const select = document.getElementById("langSelect");
    if (select && select.value !== target) select.value = target;

    if (target === "en") {
      pendingLang = null;
      setGoogTransCookie("en");
      const isTranslated =
        document.documentElement.classList.contains("translated-ltr") ||
        document.documentElement.classList.contains("translated-rtl");
      if (isTranslated) {
        window.location.reload();
      }
      return;
    }

    setGoogTransCookie(target);
    pendingLang = target;
    ensureGoogleTranslateScript();
    triggerGoogleCombo(target);
  };

  window.govI18n = {
    applyLanguage,
    getLanguage: () => activeLang
  };

  document.addEventListener("DOMContentLoaded", () => {
    markNoTranslate();
    const saved = getSavedLang();
    if (saved !== "en") {
      applyLanguage(saved);
    } else {
      setGoogTransCookie("en");
      applyDirection("en");
    }
  });
})();
