document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  const reveal = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  };

  const observer = new IntersectionObserver(reveal, { threshold: 0.15 });

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(18px)";
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(card);
  });
});
