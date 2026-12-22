/* =========================================================
   CLIENT-SIDE SITE SEARCH (VANILLA JS) — GIGW SEARCH PAGE
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const resultsContainer = document.getElementById("searchResults");
  const searchSummary = document.getElementById("searchSummary");
  const pageInput = document.getElementById("pageSearchInput");
  if (!resultsContainer || !searchSummary) return;

  const PAGES = [
    { title: "Home — Sheep Husbandry Department Jammu", url: "../index.html", desc: "Department leadership, welcome overview, core aims and objectives, and official portals." },
    { title: "About The Department", url: "./about-the-department.html", desc: "Overview of Directorate of Sheep Husbandry Jammu, functions, and administrative profile." },
    { title: "Aims & Objectives", url: "./aims-and-objectives.html", desc: "Wool and mutton production improvement, cross breeding, disease control, employment, and pasture development." },
    { title: "Who's Who", url: "./who-is-who.html", desc: "Directory of Hon'ble Minister, Principal Secretary, Director, and key department officers." },
    { title: "History", url: "./history.html", desc: "History and background of sheep and goat husbandry in Jammu Division." },
    { title: "Organizational Chart", url: "./organizational-chart.html", desc: "Hierarchy and district-level structure of Sheep Husbandry Department Jammu." },
    { title: "Achievements", url: "./achievements.html", desc: "Key milestones, breed improvement outcomes, and sector achievements." },
    { title: "Schemes", url: "./schemes.html", desc: "State and centrally sponsored sheep & goat development welfare schemes." },
    { title: "Services", url: "./services.html", desc: "Veterinary extension, breeding support, vaccination, and farmer advisory services." },
    { title: "Tenders", url: "./tenders.html", desc: "Active and archived procurement tenders and notices." },
    { title: "Orders", url: "./orders.html", desc: "Official administrative orders and office circulars issued by Directorate of Sheep Husbandry, Jammu." },
    { title: "Notifications", url: "./notifications.html", desc: "Statutory gazette notifications, RTI Act, Citizen Charter, and animal health schedules." },
    { title: "Seniority Lists", url: "./seniority-list.html", desc: "Tentative and final division-level cadre seniority lists." },
    { title: "Advertisements", url: "./advertisements.html", desc: "Public advertisements, beneficiary advisories, and awareness camps." },
    { title: "Right to Information (RTI)", url: "./rti.html", desc: "RTI Act disclosures, Public Information Officers (PIOs), and Appellate Authority details." },
    { title: "Citizen Charter (PDF, 1.6 MB)", url: "../assets/docs/citizen-charter.pdf", desc: "Official Citizen Charter document detailing service delivery standards." },
    { title: "Rules & Policies", url: "./rules-and-policies.html", desc: "Department rules, breeding policies, guidelines, and regulatory frameworks." },
    { title: "Breeding Policy", url: "./breeding-policy.html", desc: "Sheep and goat breeding policy for fine wool, mutton production, and breed improvement." },
    { title: "Bills", url: "./bills.html", desc: "Legislative bills and statutory documents." },
    { title: "List of Beneficiaries", url: "./beneficiaries.html", desc: "District-wise and year-wise beneficiary lists under departmental schemes." },
    { title: "Grievance Redressal", url: "./grievances.html", desc: "Submit citizen grievances and view redressal procedures." },
    { title: "Photo Gallery", url: "./photo-gallery.html", desc: "Photographs of departmental camps, farms, and events." },
    { title: "Parliament Q & A — Lok Sabha", url: "./lok-sabha.html", desc: "Lok Sabha parliamentary questions and replies." },
    { title: "Parliament Q & A — Rajya Sabha", url: "./rajya-sabha.html", desc: "Rajya Sabha parliamentary questions and replies." },
    { title: "Important Links", url: "./important-links.html", desc: "Links to Government of Jammu & Kashmir and Government of India portals." },
    { title: "Contact Us", url: "./contact-us.html", desc: "Directorate office address, telephone, email, and social media channels." },
    { title: "Website Policies", url: "./website-policies.html", desc: "Copyright, privacy, hyperlinking, and content archival policies." },
    { title: "Web Information Manager", url: "./web-information-manager.html", desc: "Contact details of the designated Web Information Manager (WIM)." },
    { title: "Sitemap", url: "./sitemap.html", desc: "Complete hierarchical map of all pages on this website." }
  ];

  const renderResults = (query) => {
    const q = (query || "").trim();
    if (pageInput) pageInput.value = q;

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matched = terms.length === 0
      ? PAGES
      : PAGES.filter((p) => {
          const hay = `${p.title} ${p.desc}`.toLowerCase();
          return terms.every((t) => hay.includes(t));
        });

    searchSummary.textContent = q
      ? `Showing ${matched.length} result(s) for "${q}".`
      : `Showing all ${matched.length} indexed pages.`;

    if (matched.length === 0) {
      resultsContainer.innerHTML = `<div class="alert alert-warning mb-0" role="status">No matching pages found for your query. Please try different keywords or browse the <a href="./sitemap.html">Sitemap</a>.</div>`;
      return;
    }

    const list = document.createElement("ul");
    list.className = "list-group list-group-flush";
    matched.forEach((item) => {
      const li = document.createElement("li");
      li.className = "list-group-item px-0 py-3";
      const a = document.createElement("a");
      a.href = item.url;
      a.className = "fw-bold text-decoration-none";
      a.style.color = "var(--gov-blue, #1f4e9c)";
      a.textContent = item.title;
      const p = document.createElement("p");
      p.className = "mb-0 mt-1 small gov-muted-note";
      p.textContent = item.desc;
      li.appendChild(a);
      li.appendChild(p);
      list.appendChild(li);
    });
    resultsContainer.innerHTML = "";
    resultsContainer.appendChild(list);
  };

  const params = new URLSearchParams(window.location.search);
  renderResults(params.get("q") || "");

  pageInput?.addEventListener("input", (e) => {
    renderResults(pageInput?.value || "");
  });
});
