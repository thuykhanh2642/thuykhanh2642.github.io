// Runs in <head> so the saved theme is set before the page paints.
(() => {
  let theme;
  try {
    theme = localStorage.getItem("portfolio-theme");
  } catch {
    // Storage can be blocked; follow the system setting instead.
  }
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})();
