window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

function reveal() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((section) => {
    const elementTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 90;

    if (elementTop < triggerPoint) {
      section.classList.add("active");
    }
  });
}

const tiltCards = document.querySelectorAll(".tilt-card");

function resetTilt(card) {
  card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
}

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    resetTilt(card);
  });

  card.addEventListener("blur", () => {
    resetTilt(card);
  });
});
