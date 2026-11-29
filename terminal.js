if (localStorage.getItem("ghostTheme") == "light") {
  document.body.classList.add("light-mode");
}

let btn = document.createElement("button");
btn.className = "btn";
btn.innerText = ">_";
document.body.appendChild(btn);

let term = document.createElement("div");
term.className = "ghost-term";
term.innerHTML = `
  <div class="top">
    <span class="close-btn">X</span>
  </div>
  <div class="body" id="output">
    <p style="color: #4ea8de;">Welcome! Type 'help' for commands.</p>
  </div>
  <div class="bottom">
    <span>$</span>
    <input type="text" id="cmdinput" placeholder="type here..." autocomplete="off">
  </div>
`;
document.body.appendChild(term);

let output = document.getElementById("output");
let input = document.getElementById("cmdinput");
let termcloseBtn = term.querySelector(".close-btn");

btn.onclick = function () {
  term.classList.toggle("open");
  input.focus();
};

termcloseBtn.onclick = function () {
  term.classList.remove("open");
};

function addText(msg, color) {
  let p = document.createElement("p");
  p.innerHTML = msg;
  if (color) p.style.color = color;
  output.appendChild(p);
  output.scrollTop = output;
}

input.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    let text = input.value.trim().toLowerCase();
    if (text === "") return;

    addText("$ " + text, "#aaa");
    input.value = "";

    let parts = text.split(" ");
    let cmd = parts[0];
    let arg = parts[1];

    if (cmd === "help") {
      addText("Commands:", "#3289be");
      addText("- open (home, projects, game, shop, login)");
      addText("- theme (light / dark)");
      addText("- balance");
      addText("- hack");
      addText("- whoami");
      addText("- clear");
    } else if (cmd === "open") {
      if (arg === "home") window.location.href = "GHOST.html";
      else if (arg === "projects") window.location.href = "projects.html";
      else if (arg === "game") window.location.href = "game.html";
      else if (arg === "shop") window.location.href = "shop.html";
      else if (arg === "login") window.location.href = "sign-in.html";
      else addText("Page not found!", "#e90b0b");
    } else if (cmd === "theme") {
      if (arg === "light") {
        document.body.classList.add("light-mode");
        localStorage.setItem("ghostTheme", "light");
        addText("Light mode ON", "#1be766");
      } else if (arg === "dark") {
        document.body.classList.remove("light-mode");
        localStorage.setItem("ghostTheme", "dark");
        addText("Dark mode ON", "#21df67");
      } else {
        addText("Write: theme light OR theme dark", "#f10814");
      }
    } else if (cmd === "balance") {
      let f = localStorage.getItem("Fragments") || 0;
      addText("Your fragments: " + f, "#4ea8de");
    } else if (cmd === "hack") {
      let f = Number(localStorage.getItem("Fragments")) || 0;
      f = f + 500;
      localStorage.setItem("Fragments", f);
      addText("Done! +500 fragments added.", "#22ff64");
      setTimeout(function () {
        location.reload();
      }, 1000);
    } else if (cmd === "whoami") {
      let user = localStorage.getItem("userEmail") || "Guest";
      addText("User: " + user + " | Dev: Adham", "#1591df");
    } else if (cmd === "clear") {
      output.innerHTML = "";
    } else {
      addText("Unknown command.Type 'help' ", "#e71f1f");
    }
  }
});
