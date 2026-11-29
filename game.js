const title = document.querySelector(".title");
const button = document.querySelector(".button");
const Home = document.querySelector(".home");
const projects = document.querySelector(".projects");
const Game = document.querySelector(".Game");
const shop = document.querySelector(".shop");
const total = document.querySelector(".total");
const area = document.querySelector(".area");
const launch = document.querySelector(".launch");
const gm = document.querySelector(".gm");
const exitBtn = document.querySelector(".exit-btn");
const scoreDisplay = document.getElementById("score");
let gameLoop;

window.addEventListener("DOMContentLoaded", () => {
  if (button) {
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
    button.style.transform = "translateY(0)";
  }
  if (Game) {
    Game.classList.add("active");
  }
});

if (title) {
  title.addEventListener("click", () => {
    window.location.href = "GHOST.html";
  });
}

if (Home) {
  Home.addEventListener("click", () => {
    window.location.href = "GHOST.html";
  });
}

if (shop) {
  shop.addEventListener("click", () => {
    window.location.href = "shop.html";
  });
}

if (projects) {
  projects.addEventListener("click", () => {
    window.location.href = "projects.html";
  });
}

if (launch) {
  launch.addEventListener("click", () => {
    gm.style.display = "block";
    gameLoop = setInterval(spawnGhost, 900);
  });
}
let fragments = parseInt(localStorage.getItem("Fragments")) || 0;
if (total) {
  total.innerHTML = `<p>You have ${fragments} fragments</p>`;
}
if (scoreDisplay) {
  scoreDisplay.textContent = fragments;
}
if (exitBtn) {
  exitBtn.addEventListener("click", () => {
    gm.style.display = "none";
    clearInterval(gameLoop);
    area.innerHTML = "";
    total.innerHTML = `<p>You have ${fragments} fragments</p>`;
  });
}

function spawnGhost() {
  const ghost = document.createElement("div");
  ghost.classList.add("ghost");
  ghost.textContent = "👻";

  const X = Math.random() * (area.clientWidth - 55);
  const Y = Math.random() * (area.clientHeight - 55);
  ghost.style.left = X + "px";
  ghost.style.top = Y + "px";

  ghost.addEventListener("click", () => {
    fragments++;
    scoreDisplay.textContent = fragments;
    localStorage.setItem("Fragments", fragments);
    ghost.remove();
  });

  area.appendChild(ghost);

  setTimeout(() => {
    if (area.contains(ghost)) {
      ghost.remove();
    }
  }, 2000);
}
