const salesEmail = "sales@raytechnologies.xyz";
const salesLink = document.querySelector("#sales-link");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

document.querySelector("#year").textContent = new Date().getFullYear();

if (salesEmail) {
  salesLink.href = `mailto:${salesEmail}?subject=${encodeURIComponent("RayTechnologies proje ve hizmet talebi")}`;
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}
