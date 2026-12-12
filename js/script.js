const themeButton = document.querySelector("[data-theme-toggle]");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme !== "dark";

    root.dataset.theme = isDark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(isDark));
  });
}

const yearElement = document.querySelector("[data-current-year]");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}