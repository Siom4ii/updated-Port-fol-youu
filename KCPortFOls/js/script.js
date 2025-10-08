// Detect scroll to dark sections and switch navbar colors
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const logo = document.getElementById("navLogo");
  const darkSections = document.querySelectorAll(".dark-section");

  let inDark = false;

  darkSections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
      inDark = true;
    }
  });

  if (inDark) {
    navbar.style.background = "rgba(17, 17, 17, 0.9)";
    navbar.querySelectorAll("a").forEach(a => a.style.color = "#fff");
    logo.src = "/src/images/KC logo white.png";
  } else {
    navbar.style.background = "rgba(248, 244, 237, 0.9)";
    navbar.querySelectorAll("a").forEach(a => a.style.color = "#111");
    logo.src = "/src/images/KC logo black.png";
  }
});
