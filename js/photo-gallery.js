/* =========================================================
   DYNAMIC GALLERY FOLDER LOADER + BOOTSTRAP 5 LIGHTBOX JS
   Reads all images from ../assets/Gallery/photos/ (directory
   listing on HTTP servers + photos.json manifest + offline fallback)
   and opens an accessible Bootstrap 5 modal lightbox on click.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const PHOTO_FOLDER = "../assets/Gallery/photos/";
  const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|avif|bmp)$/i;

  const gridEl = document.getElementById("galleryGrid");
  const countBadge = document.getElementById("galleryCountBadge");
  const statusEl = document.getElementById("galleryStatus");

  const modalEl = document.getElementById("galleryLightboxModal");
  const modalImg = document.getElementById("lightboxImage");
  const modalTitle = document.getElementById("lightboxModalTitle");
  const modalCounter = document.getElementById("lightboxCounter");
  const modalCaption = document.getElementById("lightboxCaption");
  const modalDownload = document.getElementById("lightboxDownloadLink");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");

  if (!gridEl || !modalEl || !modalImg) return;

  const FALLBACK_PHOTOS = [
    {
      file: "breeding-farms-and-pastures.png",
      title: "Sheep Breeding Farms & Pastures — Livestock Development in Jammu Division"
    },
    {
      file: "highland-migratory-flocks.png",
      title: "Highland Pastoral & Alpine Migratory Flocks in Jammu and Kashmir"
    },
    {
      file: "veterinary-health-camps.png",
      title: "Veterinary Health Camps & Breed Improvement Programmes"
    },
    {
      file: "rural-livestock-development.png",
      title: "Empowering Rural & Nomadic Livestock Communities in Jammu"
    },
    {
      file: "green-pastures-jammu-division.jpg",
      title: "Sheep Grazing in Green Pastures of Jammu Division"
    }
  ];

  const formatTitleFromFilename = (filename) =>
    decodeURIComponent(filename)
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

  const normalizeEntry = (entry) => {
    if (typeof entry === "string") {
      const cleanName = entry.split("/").pop().split("?")[0];
      return {
        file: cleanName,
        src: `${PHOTO_FOLDER}${cleanName}`,
        title: formatTitleFromFilename(cleanName)
      };
    }
    const cleanName = String(entry.file || "").split("/").pop().split("?")[0];
    return {
      file: cleanName,
      src: `${PHOTO_FOLDER}${cleanName}`,
      title: entry.title ? String(entry.title).trim() : formatTitleFromFilename(cleanName)
    };
  };

  const fetchManifestPhotos = async () => {
    try {
      const res = await fetch(`${PHOTO_FOLDER}photos.json`, { cache: "no-store" });
      if (!res.ok) return [];
      const data = await res.json();
      if (!Array.isArray(data)) return [];
      return data.map(normalizeEntry).filter((item) => IMAGE_EXT_RE.test(item.file));
    } catch {
      return [];
    }
  };

  const fetchDirectoryPhotos = async () => {
    try {
      const res = await fetch(PHOTO_FOLDER, { cache: "no-store" });
      if (!res.ok) return [];
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("text/html")) return [];
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const discovered = [];
      doc.querySelectorAll("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        const cleanHref = href.split("?")[0].split("#")[0];
        if (!IMAGE_EXT_RE.test(cleanHref)) return;
        const filename = cleanHref.replace(/\/+$/, "").split("/").pop();
        if (filename) discovered.push(normalizeEntry(filename));
      });
      return discovered;
    } catch {
      return [];
    }
  };

  const loadGalleryPhotos = async () => {
    if (window.location.protocol === "file:") {
      return FALLBACK_PHOTOS.map(normalizeEntry);
    }

    const [manifestItems, dirItems] = await Promise.all([
      fetchManifestPhotos(),
      fetchDirectoryPhotos()
    ]);

    const mergedMap = new Map();
    manifestItems.forEach((item) => mergedMap.set(item.file.toLowerCase(), item));
    dirItems.forEach((item) => {
      const key = item.file.toLowerCase();
      if (!mergedMap.has(key)) mergedMap.set(key, item);
    });

    if (mergedMap.size === 0) {
      return FALLBACK_PHOTOS.map(normalizeEntry);
    }
    return Array.from(mergedMap.values());
  };

  let photos = [];
  let activeIndex = 0;
  let lastTrigger = null;

  const lightboxModal =
    typeof bootstrap !== "undefined" ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;

  const renderModalSlide = (index) => {
    if (photos.length === 0) return;
    activeIndex = (index + photos.length) % photos.length;
    const item = photos[activeIndex];

    modalImg.src = item.src;
    modalImg.alt = item.title;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalCaption) modalCaption.textContent = item.title;
    if (modalCounter) modalCounter.textContent = `Photo ${activeIndex + 1} of ${photos.length}`;
    if (modalDownload) {
      modalDownload.href = item.src;
      modalDownload.setAttribute("download", item.file);
    }

    const multiple = photos.length > 1;
    if (prevBtn) prevBtn.classList.toggle("d-none", !multiple);
    if (nextBtn) nextBtn.classList.toggle("d-none", !multiple);
  };

  const openLightbox = (index, triggerEl) => {
    lastTrigger = triggerEl || null;
    renderModalSlide(index);
    lightboxModal?.show();
  };

  const renderGrid = () => {
    gridEl.innerHTML = "";
    if (countBadge) {
      countBadge.textContent = `${photos.length} ${photos.length === 1 ? "Photo" : "Photos"}`;
    }

    if (photos.length === 0) {
      if (statusEl) {
        statusEl.textContent = "No photographs found in assets/Gallery/photos/.";
        statusEl.classList.remove("d-none");
      }
      return;
    }

    if (statusEl) statusEl.classList.add("d-none");

    const PER_PAGE = 15;
    if (typeof window.__galleryPage !== "number") window.__galleryPage = 1;
    const totalPages = Math.max(1, Math.ceil(photos.length / PER_PAGE));
    if (window.__galleryPage > totalPages) window.__galleryPage = totalPages;
    if (window.__galleryPage < 1) window.__galleryPage = 1;
    const startIdx = (window.__galleryPage - 1) * PER_PAGE;
    const pagePhotos = photos.slice(startIdx, startIdx + PER_PAGE);

    const paginationEl = document.getElementById("galleryPagination");
    if (paginationEl) {
      paginationEl.innerHTML = "";
      if (totalPages > 1) {
        const makeItem = (label, page, disabled, active) => {
          const li = document.createElement("li");
          li.className = "page-item" + (disabled ? " disabled" : "") + (active ? " active" : "");
          const a = document.createElement("a");
          a.className = "page-link";
          a.href = "#";
          a.textContent = label;
          a.addEventListener("click", (e) => {
            e.preventDefault();
            if (!disabled && !active) {
              window.__galleryPage = page;
              renderGrid();
            }
          });
          li.appendChild(a);
          return li;
        };
        paginationEl.appendChild(makeItem("Previous", window.__galleryPage - 1, window.__galleryPage === 1, false));
        let sp = Math.max(1, window.__galleryPage - 2);
        let ep = Math.min(totalPages, sp + 4);
        if (ep - sp < 4) sp = Math.max(1, ep - 4);
        if (sp > 1) {
          paginationEl.appendChild(makeItem("1", 1, false, false));
          if (sp > 2) paginationEl.appendChild(makeItem("...", window.__galleryPage, true, false));
        }
        for (let p = sp; p <= ep; p++) {
          paginationEl.appendChild(makeItem(String(p), p, false, p === window.__galleryPage));
        }
        if (ep < totalPages) {
          if (ep < totalPages - 1) paginationEl.appendChild(makeItem("...", window.__galleryPage, true, false));
          paginationEl.appendChild(makeItem(String(totalPages), totalPages, false, false));
        }
        paginationEl.appendChild(makeItem("Next", window.__galleryPage + 1, window.__galleryPage === totalPages, false));
      }
    }

    const frag = document.createDocumentFragment();
    pagePhotos.forEach((item, localIdx) => {
      const index = startIdx + localIdx;
      const col = document.createElement("div");
      col.className = "col";

      const fig = document.createElement("figure");
      fig.className = "gov-pg-card card h-100 rounded-0 border m-0";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gov-pg-trigger btn p-0 border-0 rounded-0 text-start position-relative overflow-hidden";
      btn.setAttribute("aria-label", `Open ${item.title} in lightbox`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      img.loading = "lazy";
      img.className = "card-img-top rounded-0 gov-pg-thumb w-100 object-fit-cover d-block";

      const badge = document.createElement("span");
      badge.className = "gov-pg-zoom-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML = '<i class="bi bi-arrows-fullscreen"></i>';

      btn.appendChild(img);
      btn.appendChild(badge);
      btn.addEventListener("click", () => openLightbox(index, btn));

      const caption = document.createElement("figcaption");
      caption.className = "card-body py-2 px-3 bg-white border-top";
      const p = document.createElement("p");
      p.className = "card-text small fw-semibold mb-0";
      p.textContent = item.title;
      caption.appendChild(p);

      fig.appendChild(btn);
      fig.appendChild(caption);
      col.appendChild(fig);
      frag.appendChild(col);
    });

    gridEl.appendChild(frag);
  };

  prevBtn?.addEventListener("click", () => renderModalSlide(activeIndex - 1));
  nextBtn?.addEventListener("click", () => renderModalSlide(activeIndex + 1));

  modalEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      renderModalSlide(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      renderModalSlide(activeIndex + 1);
    }
  });

  modalEl.addEventListener("hidden.bs.modal", () => {
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  });

  loadGalleryPhotos().then((loaded) => {
    photos = loaded;
    renderGrid();
  });
});
