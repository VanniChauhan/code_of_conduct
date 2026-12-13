// Smoothly scroll back to top when clicking the SPEC brand logo
document.addEventListener("DOMContentLoaded", () => {
  const brandLink = document.querySelector(".brand-link");
  if (!brandLink) return;

  brandLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
