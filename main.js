document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  const iconLight = document.getElementById("icon-light");
  const iconDark = document.getElementById("icon-dark");
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  function updateIcon() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    iconLight.style.display = light ? "none" : "block";
    iconDark.style.display = light ? "block" : "none";
  }
  updateIcon();

  toggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateIcon();
  });

  const emailLink = document.getElementById("email-link");
  if (emailLink) {
    emailLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "mailto:" + ["kmunaoka", "gmail.com"].join("@");
    });
  }

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
