document.addEventListener("DOMContentLoaded", () => {

  // Potwierdzenie uruchomienia strony
  console.log("OLIVER DIGITAL – strona załadowana");

  // Animacje sekcji podczas przewijania
  const sections = document.querySelectorAll(
    ".intro, .services, .portfolio, .contact"
  );

  sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(25px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  sections.forEach(section => observer.observe(section));

  // Automatyczna aktualizacja roku w stopce
  const footer = document.querySelector(".footer p");

  if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} OLIVER DIGITAL. Wszystkie prawa zastrzeżone.`;
  }

});
