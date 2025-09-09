// Add a little animation on scroll
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let scrollPos = window.scrollY + window.innerHeight - 100;

  sections.forEach(sec => {
    if (scrollPos > sec.offsetTop) {
      sec.classList.add("fade-in");
    }
  });
});