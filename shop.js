let title = document.querySelector(".title");
let button = document.querySelector(".button");
let Home = document.querySelector(".home");
let projects = document.querySelector(".projects");
let Game = document.querySelector(".Game");
let shop = document.querySelector(".shop");
let search = document.querySelector(".search");
let bar = document.querySelector(".search_bar");
let enterBtn = document.querySelector(".Enter");
let container = document.getElementById("shop-grid");
let fragments =
  document.querySelector(".fragments") || document.getElementById("fragments");

if (title) {
  title.onclick = function () {
    window.location.href = "GHOST.html";
  };
}

window.addEventListener("DOMContentLoaded", function () {
  if (button) {
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
    button.style.transform = "translateY(0)";
  }
  if (shop) {
    shop.classList.add("active");
  }
});

if (Home) {
  Home.onclick = function () {
    window.location.href = "GHOST.html";
  };
}

if (projects) {
  projects.onclick = function () {
    window.location.href = "projects.html";
  };
}

if (Game) {
  Game.onclick = function () {
    window.location.href = "game.html";
  };
}

let savedFrags = window.localStorage.getItem("Fragments") || 0;
if (fragments) {
  fragments.innerHTML = "<p>You have " + savedFrags + " fragments</p>";
}

function getPrice(item) {
  if (!Array.isArray(item.name)) return 0;

  let index = item.name.indexOf("fragments");
  if (index > 0) {
    let raw = String(item.name[index - 1]);
    return Number(raw.replace(/,/g, "")) || 0;
  }
  return 0;
}

function checkScroll() {
  let cards = document.querySelectorAll(".items");
  let delay = 0;

  for (let i = 0; i < cards.length; i++) {
    let card = cards[i];
    if (card.dataset.seen == "true") continue;

    let top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      card.dataset.seen = "true";
      setTimeout(function () {
        card.classList.add("show");
      }, delay);
      delay += 130;
    }
  }
}

window.addEventListener("scroll", checkScroll);

function showItems(items) {
  if (!container) return;

  let html = "";
  for (let i = 0; i < items.length; i++) {
    let item = items[i];
    let name = Array.isArray(item.name) ? item.name[0] : item.name;
    let price = getPrice(item);

    html +=
      '<div class="items">' +
      '<img src="' +
      item.image +
      '" alt="' +
      name +
      '" />' +
      "<h3>" +
      name +
      "</h3>" +
      '<span class="price">buy from ' +
      price +
      " fragments</span>" +
      "<p>" +
      item.details +
      "</p>" +
      '<button class="buy" onclick="buy(' +
      price +
      ')">Buy</button>' +
      "</div>";
  }

  container.innerHTML = html;
  checkScroll();
}

function searchNow() {
  if (!bar || typeof shopData === "undefined") return;

  let text = bar.value.toLowerCase().trim();
  let result = [];

  for (let i = 0; i < shopData.length; i++) {
    let item = shopData[i];
    let name = Array.isArray(item.name) ? item.name[0] : item.name;
    if (
      name.toLowerCase().includes(text) ||
      item.details.toLowerCase().includes(text)
    ) {
      result.push(item);
    }
  }

  showItems(result);
}

if (typeof shopData !== "undefined") {
  showItems(shopData);
}

function openBar() {
  if (!bar) return;
  bar.style.width = "220px";
  bar.style.opacity = "1";
  bar.style.padding = "0 15px";
  bar.style.borderColor = "#ddd6d6";
  bar.focus();
}

function closeBar() {
  if (!bar) return;
  bar.style.width = "0px";
  bar.style.opacity = "0";
  bar.style.padding = "0px";
  bar.style.borderColor = "transparent";
}

if (bar) {
  closeBar();
  bar.oninput = searchNow;
  bar.onkeydown = function (e) {
    if (e.key === "Enter") {
      searchNow();
      closeBar();
    }
  };
}

if (search) {
  search.onclick = openBar;
}

if (enterBtn) {
  enterBtn.onclick = function () {
    searchNow();
    closeBar();
  };
}

function buy(price) {
  let myFrags = Number(window.localStorage.getItem("Fragments")) || 0;
  if (myFrags >= price) {
    myFrags -= price;
    window.localStorage.setItem("Fragments", myFrags);
    if (fragments) {
      fragments.innerHTML = "<p>You have " + myFrags + " fragments</p>";
    }
    alert("Purchase Successful! It Would Be Delivered After 2 Days Enjoy it!");
  } else {
    alert("Not enough fragments!");
  }
}
