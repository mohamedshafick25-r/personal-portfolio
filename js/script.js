const themeToggle = document.querySelector(".theme-toggle");
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
  rootElement.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    rootElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}
