const title = document.querySelector(".title");
const button = document.querySelector(".button");
const Home = document.querySelector(".home");
const projects = document.querySelector(".projects");
const Game = document.querySelector(".Game");
const shop = document.querySelector(".shop");
const frag = document.querySelector(".frag");
if (title) {
  title.style.cursor = "pointer";
  title.addEventListener("click", () => {
    window.location.href = "GHOST.html";
  });
}
window.addEventListener("DOMContentLoaded", () => {
  if (button) {
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
    button.style.transform = "translateY(0)";
  }
});
Home.addEventListener("click", () => {
  projects.classList.remove("active");
  Game.classList.remove("active");
  shop.classList.remove("active");
  Home.classList.add("active");
});
shop.addEventListener("click", () => {
  window.location.href = "shop.html";
});
Game.addEventListener("click", () => {
  window.location.href = "Game.html";
});
projects.addEventListener("click", () => {
  window.location.href = "projects.html";
});
window.addEventListener("DOMContentLoaded", () => {
  Home.classList.add("active");
});
if (button) {
  button.addEventListener("click", () => {
    Home.classList.remove("active");
  });
}

let fragments = parseInt(localStorage.getItem("Fragments")) || 0;
if (frag) {
  frag.innerHTML = `<p style="font-size:25px;">${fragments}</p>`;
}
