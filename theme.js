// Light-first theme switcher (defaults to Light; remembers Dark toggle)
(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem("baotone_theme");
  const initial = saved === "dark" ? "dark" : "light";
  root.dataset.theme = initial;

  function syncButtons() {
    const isDark = root.dataset.theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.textContent = isDark ? "☀ Light" : "☾ Dark";
      btn.setAttribute("aria-label", isDark ? "Switch to Light theme" : "Switch to Dark theme");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        localStorage.setItem("baotone_theme", next);
        syncButtons();
      });
    });
  });
})();
