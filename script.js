const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function labelToggle() {
  themeToggle.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}

function setTheme(theme) {
  root.dataset.theme = theme;
  labelToggle();
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // The theme still applies to this page when storage is blocked.
  }
}

if (themeToggle) {
  labelToggle();

  themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
    video.controls = true;
  });
}
