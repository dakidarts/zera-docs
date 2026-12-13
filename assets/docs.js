/* Zera documentation: theme, navigation, search, lightbox and code copy. */
(function () {
  "use strict";

  var root = document.documentElement;
  var themeKey = "zera-docs-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(themeKey, theme); } catch (error) { /* ignore */ }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      button.innerHTML = '<i class="bi ' + (theme === "dark" ? "bi-sun" : "bi-moon") + '"></i>';
    });
  }

  try {
    var stored = localStorage.getItem(themeKey);
    if (!stored) stored = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(stored);
  } catch (error) { applyTheme("light"); }

  document.addEventListener("click", function (event) {
    var toggle = event.target.closest("[data-theme-toggle]");
    if (toggle) applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    var nav = event.target.closest("[data-nav-toggle]");
    if (nav) document.body.classList.toggle("nav-open");
    if (event.target.closest(".nav-scrim")) document.body.classList.remove("nav-open");
  });

  /* Search --------------------------------------------------------------- */
  var searchModal = document.getElementById("searchModal");
  var searchInput = document.getElementById("docsSearchInput");
  var searchResults = document.getElementById("docsSearchResults");
  var searchIndex = null;

  function openSearch() {
    if (!searchModal) return;
    searchModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(function () { if (searchInput) searchInput.focus(); }, 30);
    if (!searchIndex) {
      fetch("search-index.json").then(function (response) { return response.json(); }).then(function (data) { searchIndex = data; }).catch(function () { searchIndex = []; });
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.hidden = true;
    document.body.style.overflow = "";
  }

  function plain(value) { return String(value || "").toLowerCase(); }

  function runSearch(query) {
    if (!searchResults) return;
    query = query.trim().toLowerCase();
    if (!query) { searchResults.innerHTML = '<div class="search-empty">Type to search the manual.</div>'; return; }
    var hits = (searchIndex || []).filter(function (item) {
      return plain(item.title + " " + item.description + " " + (item.headings || []).join(" ") + " " + item.text).indexOf(query) !== -1;
    }).slice(0, 12);
    if (!hits.length) { searchResults.innerHTML = '<div class="search-empty">No results for “' + query.replace(/</g, "&lt;") + '”.</div>'; return; }
    searchResults.innerHTML = hits.map(function (item) {
      return '<a class="search-result" href="' + item.url + '"><strong>' + item.title + '</strong><span>' + (item.group || "") + ' · ' + (item.description || "") + '</span></a>';
    }).join("");
  }

  document.querySelectorAll("[data-search-open]").forEach(function (button) {
    button.addEventListener("click", openSearch);
  });
  if (searchInput) searchInput.addEventListener("input", function () { runSearch(searchInput.value); });
  document.querySelectorAll("[data-search-close]").forEach(function (button) { button.addEventListener("click", closeSearch); });
  if (searchModal) {
    searchModal.querySelector(".scrim").addEventListener("click", closeSearch);
    runSearch("");
  }
  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
    if (event.key === "Escape") { closeSearch(); closeLightbox(); document.body.classList.remove("nav-open"); }
  });

  /* Lightbox ------------------------------------------------------------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll("[data-shot]"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxTitle = document.getElementById("lightboxTitle");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var current = -1;

  function showShot(index) {
    if (!shots.length || !lightbox) return;
    current = (index + shots.length) % shots.length;
    var trigger = shots[current];
    lightboxImage.src = trigger.getAttribute("data-shot");
    lightboxImage.alt = trigger.getAttribute("data-shot-alt") || "";
    lightboxTitle.textContent = trigger.getAttribute("data-shot-title") || "";
    lightboxCaption.textContent = trigger.getAttribute("data-shot-caption") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  shots.forEach(function (trigger, index) {
    trigger.addEventListener("click", function () { showShot(index); });
  });
  if (lightbox) {
    lightbox.querySelector(".scrim").addEventListener("click", closeLightbox);
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrev").addEventListener("click", function () { showShot(current - 1); });
    document.getElementById("lightboxNext").addEventListener("click", function () { showShot(current + 1); });
  }
  document.addEventListener("keydown", function (event) {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "ArrowLeft") showShot(current - 1);
    if (event.key === "ArrowRight") showShot(current + 1);
  });

  /* Copy code ------------------------------------------------------------ */
  document.querySelectorAll(".docs-article pre").forEach(function (pre) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = "Copy";
    button.addEventListener("click", function () {
      var code = pre.querySelector("code") || pre;
      if (navigator.clipboard) navigator.clipboard.writeText(code.innerText);
      button.textContent = "Copied";
      setTimeout(function () { button.textContent = "Copy"; }, 1400);
    });
    pre.appendChild(button);
  });
})();