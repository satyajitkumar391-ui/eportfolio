const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
  menuBtn.textContent = nav.classList.contains("show") ? "✕" : "☰";
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuBtn.textContent = "☰";
  });
});
