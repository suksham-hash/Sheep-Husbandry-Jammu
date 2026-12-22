/* =========================================================
   REUSABLE HEADER, SIDEBAR & FOOTER COMPONENT LOADER
   Supports both HTTP (fetch partials from /components/) and
   direct file:// browsing via embedded Vanilla JS fallback.
   ========================================================= */
(() => {
  const getBasePath = () => document.body.dataset.root || ".";

  const resolvePaths = (html, base) =>
    html.replace(/\{\{ROOT\}\}/g, base);

  const FALLBACK_TEMPLATES = {
    header: `
    <noscript>
      <div class="bg-warning text-dark text-center py-1 px-2 small fw-semibold border-bottom">
        JavaScript is required for interactive accessibility features. Kindly enable JavaScript in your browser.
      </div>
    </noscript>
    <a href="#main-content" class="visually-hidden-focusable gov-skip-mobile d-lg-none">Skip to main content</a>
    <header class="gov-header bg-white" role="banner">
      <div class="gov-topbar bg-white border-bottom">
        <div class="container">
          <div class="d-flex flex-column flex-lg-row align-items-stretch justify-content-between">
            <div class="gov-identity notranslate d-flex align-items-stretch justify-content-center justify-content-lg-start" translate="no">
              <span lang="hi" class="d-flex align-items-center text-decoration-none text-dark fw-semibold pe-2 border-end">जम्मू और कश्मीर सरकार</span>
              <span class="d-flex align-items-center text-decoration-none text-dark fw-semibold px-2 border-end">GOVERNMENT OF JAMMU AND KASHMIR</span>
              <span lang="ur" dir="rtl" class="d-flex align-items-center text-decoration-none text-dark fw-semibold ps-2">حکومت جموں و کشمیر</span>
            </div>
            <ul class="gov-utilities list-unstyled d-flex align-items-stretch justify-content-center flex-wrap mb-0">
              <li class="d-none d-lg-flex align-items-center border-start">
                <a href="#main-content" class="util-link text-decoration-none text-dark fw-semibold px-3">SKIP TO MAIN CONTENT</a>
              </li>
              <li class="d-flex align-items-center border-start util-search-item">
                <button type="button" id="searchToggleBtn" class="btn util-btn rounded-0" data-bs-toggle="collapse" data-bs-target="#goiSearchBox" aria-expanded="false" aria-controls="goiSearchBox" aria-label="Toggle Site Search" title="Site Search">
                  <i class="bi bi-search" aria-hidden="true"></i>
                </button>
                <div id="goiSearchBox" class="collapse goi-search-popover" role="search">
                  <form action="{{ROOT}}/pages/search.html" method="get" class="input-group goi-search-form">
                    <label for="goiSearchInput" class="visually-hidden">Search this website</label>
                    <input type="search" id="goiSearchInput" name="q" class="form-control form-control-sm rounded-0 shadow-none border-0" placeholder="GOI search" autocomplete="off" />
                    <button type="submit" class="btn btn-sm rounded-0 goi-search-submit" aria-label="Search"><i class="bi bi-search" aria-hidden="true"></i></button>
                  </form>
                </div>
              </li>
              <li class="dropdown d-flex align-items-center border-start">
                <button type="button" class="btn util-btn rounded-0" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false" aria-label="Accessibility Options" title="Accessibility Options" data-bs-auto-close="outside">
                  <span class="tt-icon" aria-hidden="true"><strong>T</strong><small>T</small></span>
                </button>
                <ul class="dropdown-menu rounded-0 p-0 gov-compact-dropdown" aria-label="Font size and contrast controls">
                  <li><button type="button" class="dropdown-item gov-font-btn" data-font="increase" title="Increase font size">A+</button></li>
                  <li><button type="button" class="dropdown-item gov-font-btn" data-font="reset" title="Reset font size">A</button></li>
                  <li><button type="button" class="dropdown-item gov-font-btn" data-font="decrease" title="Decrease font size">A-</button></li>
                  <li><button type="button" id="contrastToggleBtn" class="dropdown-item gov-contrast-btn" data-contrast-toggle="true" aria-pressed="false" title="High Contrast">A</button></li>
                </ul>
              </li>
              <li class="dropdown d-flex align-items-center border-start">
                <button type="button" class="btn util-btn rounded-0" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false" aria-label="Social Media Links" title="Social Media" data-bs-auto-close="outside">
                  <img src="{{ROOT}}/assets/images/ico-social.png" class="ico-social-img" alt="Social Media Links" />
                </button>
                <ul class="dropdown-menu rounded-0 p-0 gov-compact-dropdown gov-social-dropdown" aria-label="Social Media Links">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/contact-us.html#social-media" aria-label="Facebook" title="Facebook — Official Social Media Channels"><img src="{{ROOT}}/assets/images/ico-facebook.png" class="gov-social-icon" alt="Facebook" /></a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/contact-us.html#social-media" aria-label="Twitter" title="Twitter / X — Official Social Media Channels"><img src="{{ROOT}}/assets/images/ico-twitter.png" class="gov-social-icon" alt="Twitter" /></a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/contact-us.html#social-media" aria-label="YouTube" title="YouTube — Official Social Media Channels"><img src="{{ROOT}}/assets/images/ico-youtube.png" class="gov-social-icon" alt="YouTube" /></a></li>
                </ul>
              </li>
              <li class="d-flex align-items-center border-start">
                <a href="{{ROOT}}/pages/sitemap.html" class="btn util-btn rounded-0" aria-label="Sitemap" title="Sitemap">
                  <img src="{{ROOT}}/assets/images/ico-sitemap.png" class="img-fluid" alt="Sitemap" />
                </a>
              </li>
              <li class="d-flex align-items-center border-start ps-2">
                <label for="langSelect" class="visually-hidden">Select Language</label>
                <select id="langSelect" class="form-select form-select-sm gov-lang-select notranslate" translate="no" aria-label="Language" title="Select Language">
                  <option value="en" selected>English</option>
                  <option value="hi">हिन्दी</option>
                  <option value="ur">اردو</option>
                </select>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="gov-brandbar bg-white py-2">
        <div class="container position-relative">
          <div class="d-flex align-items-center justify-content-between gap-3">
            <h2 class="logo">
              <a href="{{ROOT}}/index.html" title="Home" rel="home" class="header__logo notranslate" id="logo" translate="no">
                <img src="{{ROOT}}/assets/images/emblem-dark.png" data-normal-src="{{ROOT}}/assets/images/emblem-dark.png" data-contrast-src="{{ROOT}}/assets/images/emblem-light.png" class="national_emblem" alt="State Emblem of India" />
                <em>
                  <span lang="hi">भेड़ पालन विभाग जम्मू</span>
                  <span>Sheep Husbandry Department Jammu</span>
                  <span lang="ur" dir="rtl">محکمہ بھیڑ پروری جموں</span>
                </em>
              </a>
            </h2>
            <div class="d-flex align-items-center gap-2">
              <a href="https://swachhbharatmission.gov.in/" target="_blank" rel="noopener noreferrer" class="swachh-logo d-none d-md-block" title="Swachh Bharat, External link that opens in a new window">
                <img src="{{ROOT}}/assets/images/swach-bharat.png" data-normal-src="{{ROOT}}/assets/images/swach-bharat.png" data-contrast-src="{{ROOT}}/assets/images/swach-bharat-y.png" alt="Swachh Bharat" class="img-fluid" />
              </a>
              <button type="button" id="mobileMenuToggle" class="btn border-0 p-1 fs-2 lh-1 text-dark d-lg-none" data-bs-toggle="collapse" data-bs-target="#mainNavCollapse" aria-controls="mainNavCollapse" aria-expanded="false" aria-label="Toggle Navigation Menu">
                <i class="bi bi-list" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <nav class="navbar navbar-expand-lg gov-navbar p-0" aria-label="Primary Navigation">
        <div class="container">
          <div class="collapse navbar-collapse" id="mainNavCollapse">
            <ul class="navbar-nav align-items-lg-stretch flex-lg-grow-1">
              <li class="nav-item">
                <a href="{{ROOT}}/index.html" class="nav-link nav-home-link" aria-label="Home"><i class="bi bi-house-door-fill" aria-hidden="true"></i></a>
              </li>
              <li class="nav-item dropdown">
                <a href="{{ROOT}}/pages/about-the-department.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">About Us</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/about-the-department.html">About The Department</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/who-is-who.html">Who's Who</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/history.html">History</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/organizational-chart.html">Organizational Chart</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/achievements.html">Achievements</a></li>
                </ul>
              </li>
              <li class="nav-item dropdown">
                <a href="{{ROOT}}/pages/veterinary-services.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Services</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/veterinary-services.html">Veterinary Services</a></li>
                </ul>
              </li>
              <li class="nav-item dropdown">
                <a href="{{ROOT}}/pages/tenders.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Governance</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/tenders.html">Tenders</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/schemes.html">Schemes</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/bills.html">Bills</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/rules-and-policies.html">Rules</a></li>
                  <li class="dropend gov-subdropdown">
                    <button type="button" class="dropdown-item dropdown-toggle gov-submenu-toggle d-flex align-items-center justify-content-between" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Policies</button>
                    <ul class="dropdown-menu gov-submenu gov-nested-submenu rounded-0 border-0 m-0 py-0">
                      <li><a class="dropdown-item" href="{{ROOT}}/pages/breeding-policy.html">Breeding Policy</a></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li class="nav-item dropdown">
                <a href="{{ROOT}}/pages/activities.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Roadmap</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/activities.html">Activities</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/future_strategies.html">Future Strategies</a></li>
                </ul>
              </li>
              <li class="nav-item"><a class="nav-link" href="{{ROOT}}/assets/docs/citizen-charter.pdf" target="_blank" rel="noopener noreferrer" title="Citizen Charter (PDF, 1.6 MB) — External file that opens in a new window">Citizen Charter<span class="visually-hidden"> (PDF, 1.6 MB, opens in a new window)</span></a></li>
              <li class="nav-item"><a href="{{ROOT}}/pages/rti.html" class="nav-link">RTI</a></li>
<li class="nav-item dropdown">
                <a href="{{ROOT}}/assets/docs/sheep%20calendar.docx" download="sheep calendar.docx" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Downloads</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/assets/docs/sheep%20calendar.docx" download="sheep calendar.docx" title="Download Sheep Calendar (DOCX, 820 KB)">Sheep Calendar<span class="visually-hidden"> (DOCX, 820 KB)</span></a></li>
              <li><a class="dropdown-item" href="{{ROOT}}/pages/orders.html">Orders</a></li>
              <li><a class="dropdown-item" href="{{ROOT}}/pages/seniority-list.html">Seniority List</a></li>
              <li><a class="dropdown-item" href="{{ROOT}}/pages/beneficiaries.html">List of Beneficiaries</a></li>
                </ul>
              </li>
              <li class="nav-item dropdown">
                <a href="{{ROOT}}/pages/photo-gallery.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Media</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/photo-gallery.html">Photo Gallery</a></li>
                </ul>
              </li>
                <li class="nav-item dropdown">
                    <a href="https://shebox.wcd.gov.in/" target="_blank" rel="noopener noreferrer" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Portals</a>
                    <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                        <li><a class="dropdown-item" href="https://shebox.wcd.gov.in/" target="_blank" rel="noopener noreferrer">SHe-Box<span class="visually-hidden"> (opens in a new window)</span></a></li>
                        <li><a class="dropdown-item" href="https://egazette.gov.in/(S(shvaeksup3fa4xiprocx05hs))/default.aspx" target="_blank" rel="noopener noreferrer">e-Gazette of India<span class="visually-hidden"> (opens in a new window)</span></a></li>
                    </ul>
                </li>
              <li class="nav-item d-lg-none d-xl-block"><a href="{{ROOT}}/pages/grievances.html" class="nav-link">Grievance</a></li>
              <li class="nav-item dropdown d-lg-none">
                <a href="{{ROOT}}/pages/lok-sabha.html" class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Parliament Q &amp; A</a>
                <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/lok-sabha.html">Lok Sabha</a></li>
                  <li><a class="dropdown-item" href="{{ROOT}}/pages/rajya-sabha.html">Rajya Sabha</a></li>
                </ul>
              </li>
              <li class="nav-item d-lg-none"><a href="{{ROOT}}/pages/important-links.html" class="nav-link">Important Links</a></li>
              <li class="nav-item d-lg-none"><a href="{{ROOT}}/pages/contact-us.html" class="nav-link">Contact Us</a></li>
            </ul>
            <button type="button" id="moreMenuBtn" class="btn gov-more-btn rounded-0 d-none d-lg-inline-flex align-items-center gap-2 ms-lg-auto" data-bs-toggle="collapse" data-bs-target="#moreMenuDrawer" aria-expanded="false" aria-controls="moreMenuDrawer">
              <span>More</span><i class="bi bi-list" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </nav>

      <div class="collapse gov-more-drawer" id="moreMenuDrawer">
        <div class="container d-none d-lg-block">
          <ul class="nav align-items-center">
            <li class="nav-item d-xl-none"><a href="{{ROOT}}/pages/grievances.html" class="nav-link gov-more-link">Grievance</a></li>
            <li class="nav-item dropdown">
              <a href="{{ROOT}}/pages/lok-sabha.html" class="nav-link dropdown-toggle gov-more-link" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">Parliament Q &amp; A</a>
              <ul class="dropdown-menu gov-submenu rounded-0 border-0 m-0 py-0">
                <li><a class="dropdown-item" href="{{ROOT}}/pages/lok-sabha.html">Lok Sabha</a></li>
                <li><a class="dropdown-item" href="{{ROOT}}/pages/rajya-sabha.html">Rajya Sabha</a></li>
              </ul>
            </li>
            <li class="nav-item"><a href="{{ROOT}}/pages/important-links.html" class="nav-link gov-more-link">Important Links</a></li>
            <li class="nav-item"><a href="{{ROOT}}/pages/contact-us.html" class="nav-link gov-more-link">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </header>`,

    footer: `
    <footer id="sitemap" class="gov-footer w-100" role="contentinfo">
      <div class="gov-footer-top py-2 text-center">
        <div class="container">
          <nav aria-label="Footer Navigation">
            <ul class="gov-footer-links list-unstyled d-flex flex-wrap justify-content-center align-items-center row-gap-1 mb-0">
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/website-policies.html">Website Policies</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/help.html">Help</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/contact-us.html">Contact Us</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/terms-and-conditions.html">Terms and Conditions</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/visitor-analytics.html">Visitor Analytics</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/faq.html">FAQ</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/disclaimer.html">Disclaimer</a></li>
              <li class="d-inline-flex align-items-center"><a href="{{ROOT}}/pages/sitemap.html">Sitemap</a></li>
            </ul>
          </nav>
        </div>
      </div>
      <div class="gov-footer-bottom py-3 text-center">
        <div class="container">
          <div class="d-flex flex-column align-items-center justify-content-center gap-1">
            <p class="mb-0">
              Website Content Managed by <strong class="text-white">Directorate of Sheep Husbandry, Jammu — Government of Jammu &amp; Kashmir</strong>
            </p>
            <p class="gov-footer-meta mb-0">
              <span>Official Department Portal</span> &middot;
              <strong class="text-white">Last Updated: <time datetime="2026-12-10">10-12-2026</time></strong>
            </p>
          </div>
        </div>
      </div>
    </footer>`
  };

  const loadPart = async (slotId, name, base) => {
    const slot = document.getElementById(slotId);
    if (!slot) return;

    let raw = "";
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch(`${base}/components/${name}.html`);
        if (res.ok) raw = await res.text();
      } catch {
        // Fallback to embedded template below
      }
    }
    if (!raw) raw = FALLBACK_TEMPLATES[name] || "";
    slot.outerHTML = resolvePaths(raw, base);
  };

  document.addEventListener("DOMContentLoaded", async () => {
    const base = getBasePath();
    await Promise.all([
      loadPart("siteHeader", "header", base),
      loadPart("siteFooter", "footer", base)
    ]);

    if (typeof window.initGovHeader === "function") {
      window.initGovHeader();
    }
  });
})();
