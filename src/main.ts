const yearElement = document.querySelector<HTMLElement>("[data-year]");

if (yearElement !== null) {
  yearElement.textContent = String(new Date().getFullYear());
}
