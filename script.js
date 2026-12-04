const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterEmpty = document.querySelector("#filter-empty");
const menuToggle = document.querySelector(".mobile-menu");
const sidebar = document.querySelector("#sidebar");
const themeToggle = document.querySelector(".theme-toggle");
const year = new Date().getFullYear();

document.querySelector("#current-year").textContent = year;
document.querySelector("#footer-year").textContent = year;

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      visibleCount += Number(visible);
    });

    filterEmpty.hidden = visibleCount > 0;
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  sidebar.classList.toggle("is-open", !isExpanded);
});

sidebar.querySelectorAll(".side-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    sidebar.classList.remove("is-open");
    sidebar.querySelectorAll(".side-link").forEach((item) => {
      item.classList.toggle("is-current", item === link);
    });
  });
});

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Light theme" : "Dark theme";
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☼" : "◐";
});
