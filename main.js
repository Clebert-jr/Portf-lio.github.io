const linksInternos = document.querySelectorAll('.js-menu a[href^="#"]');

function scrollToSection(event) {
  event.preventDefault();
  const href = event.currentTarget.getAttribute("href");
  const section = document.querySelector(href);
  const topo = section.offsetTop;
  window.scrollTo({
    top: topo,
    behavior: "smooth",
  });
}

linksInternos.forEach((link) => {
  link.addEventListener("click", scrollToSection);
});

const sections = document.querySelectorAll(".js-scroll");
const windowValor = window.innerHeight * 0.7;
function animaScroll() {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const sectionAnimacao = sectionTop - windowValor < 0;
    if (sectionAnimacao) {
      section.classList.add("ativo");
    } else section.classList.remove("ativo");
  });
}
window.addEventListener("scroll", animaScroll);
animaScroll();
