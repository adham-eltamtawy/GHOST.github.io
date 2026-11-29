const title = document.querySelector(".title");
const button = document.querySelector(".button");
const Home = document.querySelector(".home");
const projects = document.querySelector(".projects");
const Game = document.querySelector(".Game");
const shop = document.querySelector(".shop");
const search = document.querySelector(".search");
const bar = document.querySelector(".search_bar");
const enterBtn = document.querySelector(".Enter");
const container = document.getElementById("shop-grid");
const fragments =
  document.querySelector(".fragments") || document.getElementById("fragments");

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
  if (shop) {
    shop.classList.add("active");
  }
});

if (Home) {
  Home.addEventListener("click", () => {
    Home.classList.remove("active");
    if (projects) projects.classList.remove("active");
    if (shop) shop.classList.remove("active");
    if (Game) Game.classList.remove("active");
    window.location.href = "GHOST.html";
  });
}

if (projects) {
  projects.addEventListener("click", () => {
    if (Home) Home.classList.remove("active");
    if (Game) Game.classList.remove("active");
    if (shop) shop.classList.remove("active");
    projects.classList.add("active");
    window.location.href = "projects.html";
  });
}

if (Game) {
  Game.addEventListener("click", () => {
    if (Home) Home.classList.remove("active");
    if (projects) projects.classList.remove("active");
    if (shop) shop.classList.remove("active");
    Game.classList.add("active");
    window.location.href = "game.html";
  });
}

const fragment = window.localStorage.getItem("Fragments") || 0;
if (fragments) {
  fragments.innerHTML = `<p>You have ${fragment} fragments</p>`;
}

function getPrice(item) {
  if (!Array.isArray(item.name)) return 0;

  let fragindex = item.name.indexOf("fragments");
  if (fragindex > 0) {
    let rawindex = String(item.name[fragindex - 1]);
    return Number(rawindex.replace(/,/g, "")) || 0;
  }
  return 0;
}

function render(items) {
  if (!container) return;

  const cardshtml = items.map((item) => {
    const productName = Array.isArray(item.name) ? item.name[0] : item.name;
    let price = getPrice(item);

    return `
      <div class="items show">
        <img src="${item.image}" alt="${productName}" />
        <h3>${productName}</h3>
        <span class="price">buy from ${price} fragments</span>
        <p>${item.details}</p>
        <button class="buy" onclick="buy(${price})">Buy</button>
      </div>
    `;
  });

  container.innerHTML = cardshtml.join("");
}

function searchItems() {
  if (!bar || typeof shopData === "undefined") return;

  const query = bar.value.toLowerCase().trim();
  const filtered = shopData.filter((item) => {
    const productName = Array.isArray(item.name) ? item.name[0] : item.name;
    return (
      productName.toLowerCase().includes(query) ||
      item.details.toLowerCase().includes(query)
    );
  });

  render(filtered);
}

if (typeof shopData !== "undefined") {
  render(shopData);
}

if (bar) {
  bar.style.width = "0px";
  bar.style.opacity = "0";
  bar.style.padding = "0px";
  bar.style.borderColor = "transparent";

  bar.addEventListener("input", searchItems);
  bar.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      searchItems();
      closeSearchBar();
    }
  });
}

function openSearchBar() {
  if (!bar) return;
  bar.style.width = "220px";
  bar.style.opacity = "1";
  bar.style.padding = "0 15px";
  bar.style.borderColor = "#ddd6d6";
  bar.focus();
}

function closeSearchBar() {
  if (!bar) return;
  bar.style.width = "0px";
  bar.style.opacity = "0";
  bar.style.padding = "0px";
  bar.style.borderColor = "transparent";
}

if (search) {
  search.addEventListener("click", openSearchBar);
}

if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    searchItems();
    closeSearchBar();
  });
}
function buy(price) {
  let Fragments = Number(window.localStorage.getItem("Fragments")) || 0;
  if (Fragments >= price) {
    Fragments -= price;
    window.localStorage.setItem("Fragments", Fragments);
    if (fragments) {
      fragments.innerHTML = `<p>You have ${Fragments} fragments</p>`;
    }
    alert("Purchase Successful! It Would Be Delivered After 2 Days Enjoy it!");
  } else {
    alert("Not enough fragments!");
  }
}
