/**
 * Reusable Paginated Document Table (Bootstrap 5)
 * Usage:
 *   initPaginatedDocs({
 *     data: window.SENIORITY_LIST_DOCS,
 *     tbodyId: "docsTableBody",
 *     paginationId: "docsPagination",
 *     infoId: "docsInfo",
 *     searchInputId: "docsSearch", // optional
 *     perPage: 10
 *   });
 */
(function (global) {
    "use strict";

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function encodeFilePath(filePath) {
        return String(filePath || "")
            .split("/")
            .map(function (segment) {
                if (!segment || segment === "." || segment === "..") {
                    return segment;
                }
                // Replace Windows NTFS-illegal filename chars with '_' to match extracted files on disk
                var normalized = segment.replace(/["|*?<>]/g, "_");
                return encodeURIComponent(normalized);
            })
            .join("/");
    }

    function getFileMeta(filePath) {
        var raw = String(filePath || "");
        var fileName = raw.split("/").pop() || "document";
        var extMatch = fileName.match(/\.([a-z0-9]+)$/i);
        var ext = extMatch ? extMatch[1].toLowerCase() : "pdf";

        if (ext === "xlsx" || ext === "xls") {
            return {
                icon: "bi-file-earmark-excel-fill text-success",
                label: "XLSX",
                isDownloadOnly: true,
                fileName: fileName
            };
        }
        if (ext === "docx" || ext === "doc") {
            return {
                icon: "bi-file-earmark-word-fill text-primary",
                label: "DOCX",
                isDownloadOnly: true,
                fileName: fileName
            };
        }
        return {
            icon: "bi-file-earmark-pdf-fill",
            label: "PDF",
            isDownloadOnly: false,
            fileName: fileName
        };
    }

    function initPaginatedDocs(config) {
        var allData = Array.isArray(config.data) ? config.data : [];
        var perPage = config.perPage || 15;
        var tbody = document.getElementById(config.tbodyId);
        var paginationEl = document.getElementById(config.paginationId);
        var infoEl = config.infoId ? document.getElementById(config.infoId) : null;
        var searchEl = config.searchInputId ? document.getElementById(config.searchInputId) : null;

        if (!tbody || !paginationEl) return;

        var currentPage = 1;
        var filteredData = allData.slice();

        function renderTable() {
            var total = filteredData.length;
            var totalPages = Math.max(1, Math.ceil(total / perPage));
            if (currentPage > totalPages) currentPage = totalPages;
            if (currentPage < 1) currentPage = 1;

            var startIdx = (currentPage - 1) * perPage;
            var endIdx = Math.min(startIdx + perPage, total);
            var pageItems = filteredData.slice(startIdx, endIdx);

            if (total === 0) {
                tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-4">No matching documents found.</td></tr>';
            } else {
                var rowsHtml = pageItems.map(function (item, idx) {
                    var sno = startIdx + idx + 1;
                    var safeTitle = escapeHtml(item.title);
                    var safeHref = escapeHtml(encodeFilePath(item.file));
                    var meta = getFileMeta(item.file);
                    var linkAttrs = meta.isDownloadOnly
                        ? 'download="' + escapeHtml(meta.fileName) + '"'
                        : 'target="_blank" rel="noopener noreferrer"';
                    var actionHint = meta.isDownloadOnly
                        ? '(' + meta.label + ' download)'
                        : '(' + meta.label + ', opens in a new window)';
                    return (
                        '<tr>' +
                            '<td>' + sno + '</td>' +
                            '<td>' + safeTitle + '</td>' +
                            '<td class="text-center">' +
                                '<a href="' + safeHref + '" ' + linkAttrs + ' ' +
                                   'class="gov-pdf-download" ' +
                                   'aria-label="Download ' + safeTitle + ' ' + actionHint + '" ' +
                                   'title="Download ' + safeTitle + ' (' + meta.label + ')">' +
                                    '<i class="bi ' + meta.icon + ' fs-5" aria-hidden="true"></i>' +
                                    '<span class="visually-hidden">Download ' + meta.label + '</span>' +
                                '</a>' +
                            '</td>' +
                        '</tr>'
                    );
                }).join("");
                tbody.innerHTML = rowsHtml;
            }

            if (infoEl) {
                infoEl.textContent = total === 0
                    ? "Showing 0 entries"
                    : "Showing " + (startIdx + 1) + " to " + endIdx + " of " + total + " entries";
            }

            renderPagination(totalPages);
        }

        function createPageItem(label, page, disabled, active) {
            var li = document.createElement("li");
            li.className = "page-item" + (disabled ? " disabled" : "") + (active ? " active" : "");
            var a = document.createElement("a");
            a.className = "page-link";
            a.href = "#";
            a.textContent = label;
            if (!disabled && !active) {
                a.addEventListener("click", function (e) {
                    e.preventDefault();
                    currentPage = page;
                    renderTable();
                });
            } else {
                a.addEventListener("click", function (e) { e.preventDefault(); });
            }
            li.appendChild(a);
            return li;
        }

        function renderPagination(totalPages) {
            paginationEl.innerHTML = "";
            if (totalPages <= 1) return;

            paginationEl.appendChild(createPageItem("Previous", currentPage - 1, currentPage === 1, false));

            var startPage = Math.max(1, currentPage - 2);
            var endPage = Math.min(totalPages, startPage + 4);
            if (endPage - startPage < 4) {
                startPage = Math.max(1, endPage - 4);
            }

            if (startPage > 1) {
                paginationEl.appendChild(createPageItem("1", 1, false, false));
                if (startPage > 2) {
                    paginationEl.appendChild(createPageItem("...", currentPage, true, false));
                }
            }

            for (var p = startPage; p <= endPage; p++) {
                paginationEl.appendChild(createPageItem(String(p), p, false, p === currentPage));
            }

            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    paginationEl.appendChild(createPageItem("...", currentPage, true, false));
                }
                paginationEl.appendChild(createPageItem(String(totalPages), totalPages, false, false));
            }

            paginationEl.appendChild(createPageItem("Next", currentPage + 1, currentPage === totalPages, false));
        }

        if (searchEl) {
            searchEl.oninput = function () {
                var q = searchEl.value.trim().toLowerCase();
                filteredData = q
                    ? allData.filter(function (item) {
                        return item.title.toLowerCase().indexOf(q) !== -1;
                    })
                    : allData.slice();
                currentPage = 1;
                renderTable();
            };
        }

        renderTable();
    }

    global.initPaginatedDocs = initPaginatedDocs;
})(window);
