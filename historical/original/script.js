window.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("initBtn");
  if (!btn) return;

  btn.addEventListener("click", function () {
    if (btn.disabled) return;

    btn.disabled = true;
    btn.classList.add("loading");

    let dots = 1;
    btn.textContent = "Status: initializing.";

    const interval = setInterval(function () {
      dots = (dots % 3) + 1;
      btn.textContent = "Status: initializing" + ".".repeat(dots);
    }, 500);

    setTimeout(function () {
      clearInterval(interval);
      window.location.href = "home.html";
    }, 3000);
  });
});