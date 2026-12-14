window.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("initBtn");

  if (btn) {
    btn.addEventListener("click", function () {
      if (btn.disabled) return;

      btn.disabled = true;
      btn.classList.add("loading");

      let dots = 1;
      btn.textContent = "Status: initializing translAItor.";

      const interval = setInterval(function () {
        dots = (dots % 3) + 1;
        btn.textContent = "Status: initializing translAItor" + ".".repeat(dots);
      }, 500);

      setTimeout(function () {
        clearInterval(interval);
        window.location.href = "home_v2.html";
      }, 2200);
    });
  }

  const cards = document.querySelectorAll(".project-card");
  cards.forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (window.matchMedia("(max-width: 768px)").matches) {
        if (!card.classList.contains("is-open")) {
          event.preventDefault();
          cards.forEach(function (other) {
            if (other !== card) other.classList.remove("is-open");
          });
          card.classList.add("is-open");
        }
      }
    });
  });
});
