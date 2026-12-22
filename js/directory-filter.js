/* =========================================================
   WHO'S WHO DIRECTORY FILTER & SEARCH (VANILLA JS)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll("[data-dir-filter]");
  const searchInput = document.getElementById("directorySearchInput");
  const statusEl = document.getElementById("directoryFilterStatus");
  const emptyRow = document.getElementById("directoryEmptyRow");
  const table = document.getElementById("directoryTable");
  if (!table) return;

  const dataRows = Array.from(table.querySelectorAll("tbody tr[data-level]"));
  const groupRows = Array.from(table.querySelectorAll("tbody tr.gov-table-group"));
  let activeLevel = "all";

  const applyFilter = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    dataRows.forEach((row) => {
      const level = row.dataset.level || "";
      const matchesLevel = activeLevel === "all" || level === activeLevel;
      const matchesQuery = !q || row.textContent.toLowerCase().includes(q);
      const show = matchesLevel && matchesQuery;
      row.classList.toggle("d-none", !show);
      if (show) visibleCount += 1;
    });

    groupRows.forEach((groupRow) => {
      const groupLevel = groupRow.dataset.group || "";
      const hasVisibleChild = dataRows.some(
        (r) => r.dataset.level === groupLevel && !r.classList.contains("d-none")
      );
      groupRow.classList.toggle("d-none", !hasVisibleChild);
    });

    if (emptyRow) {
      emptyRow.classList.toggle("d-none", visibleCount > 0);
    }

    if (statusEl) {
      statusEl.textContent = `Showing ${visibleCount} of ${dataRows.length} officers.`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLevel = btn.dataset.dirFilter || "all";
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener("input", applyFilter);
});
