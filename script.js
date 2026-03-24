const scoreElement = document.getElementById("focus-score");
const revealElements = document.querySelectorAll(
  ".info-card, .demo-feature, .demo-card, .testimonial, .offer-panel, .legal-card"
);
const floatingCards = document.querySelectorAll("[data-float-card]");

let score = 72;

const animateScore = () => {
  const interval = setInterval(() => {
    score += 1;
    scoreElement.textContent = `${score}%`;

    if (score >= 82) {
      clearInterval(interval);
    }
  }, 70);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});

floatingCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

window.addEventListener("load", animateScore);
