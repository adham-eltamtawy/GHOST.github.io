let title = document.querySelector(".title");
let button = document.querySelector(".button");
let Home = document.querySelector(".home");
let projects = document.querySelector(".projects");
let Game = document.querySelector(".Game");
let shop = document.querySelector(".shop");
let total = document.querySelector(".total");
let area = document.querySelector(".area");
let launch = document.querySelector(".launch");
let gm = document.querySelector(".gm");
let exitBtn = document.querySelector(".exit-btn");
let score = document.getElementById("score");

let popSound = new Audio("pop-sound.mp3");

let loop;
let fragments = parseInt(localStorage.getItem("Fragments")) || 0;
let combo = 0;
let lastTime = 0;

function playSound() {
  popSound.currentTime = 0;
  popSound.play();
}

window.addEventListener("DOMContentLoaded", function () {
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
  title.addEventListener("click", function () {
    window.location.href = "GHOST.html";
  });
}

if (Home) {
  Home.addEventListener("click", function () {
    window.location.href = "GHOST.html";
  });
}

if (shop) {
  shop.addEventListener("click", function () {
    window.location.href = "shop.html";
  });
}

if (projects) {
  projects.addEventListener("click", function () {
    window.location.href = "projects.html";
  });
}

function showScore() {
  if (total) {
    total.innerHTML = "<p>You have " + fragments + " fragments</p>";
  }
  if (score) {
    if (combo > 1) {
      score.textContent = fragments + " (x" + combo + " Combo!)";
    } else {
      score.textContent = fragments;
    }
  }
}

showScore();

if (launch) {
  launch.addEventListener("click", function () {
    gm.style.opacity = "0";
    gm.style.display = "block";
    gm.style.transition = "opacity 0.4s ease";
    setTimeout(function () {
      gm.style.opacity = "1";
    }, 20);

    combo = 0;
    loop = setInterval(addGhost, 900);
  });
}

if (exitBtn) {
  exitBtn.addEventListener("click", function () {
    clearInterval(loop);
    gm.style.opacity = "0";
    setTimeout(function () {
      gm.style.display = "none";
      area.innerHTML = "";
      combo = 0;
      showScore();
    }, 400);
  });
}

function addGhost() {
  let ghost = document.createElement("div");
  let gold = Math.random() < 0.2;
  ghost.classList.add("ghost");

  if (gold) {
    ghost.textContent = "👑";
    ghost.style.filter = "drop-shadow(0 0 18px gold)";
  } else {
    ghost.textContent = "👻";
  }

  let w = area.clientWidth - 65;
  let h = area.clientHeight - 65;

  if (w < 20) {
    w = 20;
  }
  if (h < 60) {
    h = 60;
  }

  let X = Math.random() * w;
  let Y = Math.random() * h;
  ghost.style.left = X + "px";
  ghost.style.top = Y + "px";

  ghost.style.opacity = "0";
  ghost.style.transform = "scale(0.6) translateY(12px)";
  ghost.style.transition = "opacity 0.35s ease, transform 0.35s ease-out";

  area.appendChild(ghost);

  setTimeout(function () {
    ghost.style.opacity = "1";
    ghost.style.transform = "scale(1) translateY(0)";
  }, 20);

  let hit = false;

  ghost.addEventListener("click", function () {
    if (hit) {
      return;
    }
    hit = true;

    let now = Date.now();
    if (now - lastTime < 1200) {
      combo = combo + 1;
    } else {
      combo = 1;
    }
    lastTime = now;

    let add = 1;
    if (gold) {
      add = 5;
    }
    if (combo >= 3) {
      add = add * 2;
    }

    fragments = fragments + add;
    localStorage.setItem("Fragments", fragments);
    playSound();
    showScore();

    ghost.style.transform = "scale(1.4) translateY(-15px)";
    ghost.style.opacity = "0";
    setTimeout(function () {
      if (area.contains(ghost)) {
        ghost.remove();
      }
    }, 300);
  });

  let time = 2100;
  if (gold) {
    time = 1400;
  }

  setTimeout(function () {
    if (!hit && area.contains(ghost)) {
      ghost.style.opacity = "0";
      ghost.style.transform = "scale(0.75) translateY(10px)";
      setTimeout(function () {
        if (area.contains(ghost)) {
          ghost.remove();
        }
      }, 350);
    }
  }, time);
}
