(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try { saved = localStorage.getItem("jemilat-theme"); } catch (_) {}
  function setTheme(value) {
    root.dataset.theme = value;
    if (!theme) return;
    const dark = value === "dark";
    theme.setAttribute("aria-pressed", String(dark));
    theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    theme.querySelector(".theme-symbol").textContent = dark ? "☀" : "☾";
    theme.querySelector(".theme-label").textContent = dark ? "Light" : "Dark";
  }
  setTheme(saved === "dark" || saved === "light" ? saved : media.matches ? "dark" : "light");
  if (theme) {
    theme.hidden = false;
    theme.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
      try { localStorage.setItem("jemilat-theme", next); } catch (_) {}
    });
  }
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menu && nav) {
    const small = window.matchMedia("(max-width: 700px)");
    function closeMenu(returnFocus) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      if (returnFocus) menu.focus();
    }
    function updateMenu() { menu.hidden = !small.matches; closeMenu(false); }
    updateMenu();
    if (small.addEventListener) small.addEventListener("change", updateMenu);
    menu.addEventListener("click", function () {
      const open = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") closeMenu(true);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });
  }
  const copy = document.querySelector(".copy-email");
  const status = document.querySelector(".status-message");
  if (copy && status && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(copy.dataset.email);
        status.textContent = "Email address copied.";
      } catch (_) {
        status.textContent = "Unable to copy automatically. You can select the email address above.";
      }
    });
  }
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });
}());
