const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (reducedMotion || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    // The new theme opens from the button as an ellipse, like a portal in Shifter.
    const box = themeToggle.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => setTheme(next)).ready.then(() => {
      root.animate(
        { clipPath: [`ellipse(0 0 at ${x}px ${y}px)`, `ellipse(${reach}px ${reach * 1.5}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.3, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {
      // A skipped transition has already switched the theme.
    });
  });
}

if (reducedMotion) {
  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
    video.controls = true;
  });
}
