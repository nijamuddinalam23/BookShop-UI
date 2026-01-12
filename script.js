const mobileLinks = document.querySelectorAll(".mobile-nav a");

function toggleMenu() {
  const mobileNav = document.getElementById("mobileNav");
  mobileNav.classList.toggle("active");
}

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileNav").classList.remove("active");
  });
});
