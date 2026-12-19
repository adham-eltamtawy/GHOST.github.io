let title = document.querySelector(".title");
let button = document.querySelector(".button");
let Home = document.querySelector(".home");
let projects = document.querySelector(".projects");
let Game = document.querySelector(".Game");
let shop = document.querySelector(".shop");
let box = document.querySelector(".box");
let plus = document.querySelector(".plus");
let header = document.querySelector(".header");
let inf = document.querySelector(".inf");
let footer = document.querySelector(".footer");
let soft = document.querySelector(".software");
let hard = document.querySelector(".hardware");
let next = document.querySelector(".next");
let kind = document.querySelector(".kind");
let idea = document.querySelector("#idea");
let back = document.querySelector(".back");
let two = document.querySelector("#two");
let three = document.querySelector("#three");
let textarea = document.querySelector("textarea");
let x = document.querySelector(".x");
let Name = document.querySelector("#name");
let untitled = document.querySelector("#untitled");
let newbox = document.querySelector(".newbox");

let type = "software";

function showProjects() {
  let oldCards = document.querySelectorAll(".saved-card");
  for (let i = 0; i < oldCards.length; i++) {
    oldCards[i].remove();
  }

  let data = localStorage.getItem("ghostProjects");
  let list = data ? JSON.parse(data) : [];

  for (let i = 0; i < list.length; i++) {
    let item = list[i];
    let card = document.createElement("div");
    card.className = "newbox home-card saved-card";
    card.style.display = "inline-block";
    card.style.opacity = "0";
    card.style.transform = "translateY(14px) scale(0.96)";
    card.style.transition =
      "opacity 0.45s cubic-bezier(0.2, 0.9, 0.3, 1), transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1)";
    card.style.position = "relative";

    card.innerHTML =
      '<div class="row">' +
      "<h3>" +
      item.title +
      "</h3>" +
      "<span>" +
      item.type +
      "</span>" +
      "</div>" +
      '<p class="p" style="font-size: 14px; margin-bottom: 12px;">' +
      (item.idea || "No description provided.") +
      "</p>" +
      '<button class="del-btn" data-num="' +
      i +
      '">Delete</button>';

    box.parentElement.insertBefore(card, box.nextSibling);

    setTimeout(
      function () {
        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
      },
      30 + i * 60,
    );
  }

  let delBtns = document.querySelectorAll(".del-btn");
  for (let j = 0; j < delBtns.length; j++) {
    delBtns[j].onclick = function (e) {
      e.stopPropagation();
      let btn = this;
      let card = btn.parentElement;
      let num = parseInt(btn.getAttribute("data-num"));

      card.style.opacity = "0";
      card.style.transform = "scale(0.88) translateY(10px)";

      setTimeout(function () {
        let data = localStorage.getItem("ghostProjects");
        let list = data ? JSON.parse(data) : [];
        list.splice(num, 1);
        localStorage.setItem("ghostProjects", JSON.stringify(list));
        showProjects();
      }, 340);
    };
  }
}

function hideAll() {
  inf.style.opacity = "0";
  setTimeout(function () {
    inf.style.display = "none";
    Name.style.display = "none";
    idea.style.display = "none";
    kind.style.display = "flex";
    kind.style.opacity = "1";
    kind.style.transform = "translateY(0)";
    two.style.borderTop = "2px solid gray";
    two.style.color = "gray";
    three.style.borderTop = "2px solid gray";
    three.style.color = "gray";

    box.style.display = "inline-block";
    title.style.display = "inline-block";
    button.style.display = "block";
    header.style.display = "block";
    footer.style.display = "block";

    showProjects();
  }, 400);
}

window.addEventListener("DOMContentLoaded", function () {
  if (button) {
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
    button.style.transform = "translateY(0)";
  }
  if (inf) inf.style.height = "100vh";
  if (projects) projects.classList.add("active");

  showProjects();
});

if (title) {
  title.style.cursor = "pointer";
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
if (Game) {
  Game.addEventListener("click", function () {
    window.location.href = "game.html";
  });
}

if (plus) {
  plus.addEventListener("click", function () {
    box.style.display = "none";
    title.style.display = "none";
    button.style.display = "none";
    header.style.display = "none";
    footer.style.display = "none";

    let oldCards = document.querySelectorAll(".saved-card");
    for (let i = 0; i < oldCards.length; i++) {
      oldCards[i].style.display = "none";
    }
    idea.style.display = "none";
    Name.style.display = "none";

    if (soft) {
      soft.style.opacity = "0";
      soft.style.transform = "translateY(28px) scale(0.92)";
    }
    if (hard) {
      hard.style.opacity = "0";
      hard.style.transform = "translateY(28px) scale(0.92)";
    }

    if (inf) {
      inf.style.opacity = "0";
      inf.style.display = "block";
      inf.style.height = "100vh";
      inf.style.zIndex = "9999";
      inf.style.transition = "opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
      setTimeout(function () {
        inf.style.opacity = "1";
      }, 20);
    }

    if (kind) {
      kind.style.opacity = "1";
      kind.style.display = "flex";
    }

    setTimeout(function () {
      if (soft) {
        soft.style.opacity = "0.9";
        soft.style.transform = "translateY(0) scale(1)";
      }
    }, 180);

    setTimeout(function () {
      if (hard) {
        hard.style.opacity = "0.9";
        hard.style.transform = "translateY(0) scale(1)";
      }
    }, 320);
  });
}

function goIdea(newType) {
  type = newType;
  kind.style.transition =
    "opacity 0.38s cubic-bezier(0.4, 0, 0.2, 1), transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)";
  kind.style.opacity = "0";
  kind.style.transform = "translateY(-14px)";

  setTimeout(function () {
    kind.style.display = "none";
    idea.style.opacity = "0";
    idea.style.transform = "translateY(18px)";
    idea.style.display = "block";
    idea.style.height = "auto";
    setTimeout(function () {
      idea.style.transition =
        "opacity 0.45s cubic-bezier(0.19, 1, 0.22, 1), transform 0.45s cubic-bezier(0.19, 1, 0.22, 1)";
      idea.style.opacity = "1";
      idea.style.transform = "translateY(0)";
      two.style.borderTop = "2px solid white";
      two.style.color = "#e0d2d2";
    }, 20);
  }, 360);
}

if (soft) {
  soft.addEventListener("click", function () {
    soft.style.border = "2px solid white";
    soft.style.opacity = "1";
    soft.style.backgroundColor = "#242424";
    hard.style.border = "1px solid gray";
    hard.style.opacity = "0.7";
    hard.style.backgroundColor = "";
    setTimeout(function () {
      goIdea("software");
    }, 280);
  });
}

if (hard) {
  hard.addEventListener("click", function () {
    hard.style.border = "2px solid white";
    hard.style.opacity = "1";
    hard.style.backgroundColor = "#242424";
    soft.style.border = "1px solid gray";
    soft.style.opacity = "0.7";
    soft.style.backgroundColor = "";
    setTimeout(function () {
      goIdea("hardware");
    }, 280);
  });
}

function updateCard() {
  if (!newbox) return;
  let t = untitled.value.trim() || "Untitled";
  let d = textarea.value.trim() || "Your project idea preview...";
  newbox.innerHTML =
    '<div class="row">' +
    "<h3>" +
    t +
    "</h3>" +
    "<span>" +
    type +
    "</span>" +
    "</div>" +
    '<p class="p" style="font-size: 14px;">' +
    d +
    "</p>";
}

if (textarea) {
  textarea.addEventListener("input", updateCard);
}

if (untitled) {
  untitled.addEventListener("input", updateCard);
}

if (next) {
  next.addEventListener("click", function () {
    if (Name.style.display == "block") {
      let finalTitle = untitled.value.trim() || "Untitled";
      let data = localStorage.getItem("ghostProjects");
      let list = data ? JSON.parse(data) : [];
      list.push({
        title: finalTitle,
        type: type,
        idea: textarea.value.trim(),
      });
      localStorage.setItem("ghostProjects", JSON.stringify(list));

      untitled.value = "";
      textarea.value = "";
      hideAll();
    } else if (idea.style.display == "block") {
      idea.style.transition =
        "opacity 0.38s cubic-bezier(0.4, 0, 0.2, 1), transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)";
      idea.style.opacity = "0";
      idea.style.transform = "translateY(-14px)";

      setTimeout(function () {
        idea.style.display = "none";
        three.style.borderTop = "2px solid white";
        three.style.color = "#e0d2d2";
        Name.style.opacity = "0";
        Name.style.transform = "translateY(16px)";
        Name.style.display = "block";
        Name.style.height = "100vh";
        if (newbox) {
          Name.appendChild(newbox);
          newbox.classList.remove("home-card");
          newbox.style.display = "inline-block";
          newbox.style.opacity = "1";
          updateCard();
        }
        setTimeout(function () {
          Name.style.transition =
            "opacity 0.42s cubic-bezier(0.19, 1, 0.22, 1), transform 0.42s cubic-bezier(0.19, 1, 0.22, 1)";
          Name.style.opacity = "1";
          Name.style.transform = "translateY(0)";
        }, 20);
      }, 360);
    } else if (kind.style.display != "none") {
      goIdea(type);
    }
  });
}

if (back) {
  back.addEventListener("click", function () {
    if (Name.style.display == "block") {
      Name.style.transition =
        "opacity 0.38s cubic-bezier(0.4, 0, 0.2, 1), transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)";
      Name.style.opacity = "0";
      Name.style.transform = "translateY(14px)";

      setTimeout(function () {
        Name.style.display = "none";
        idea.style.opacity = "0";
        idea.style.transform = "translateY(-14px)";
        idea.style.display = "block";
        idea.style.height = "auto";
        setTimeout(function () {
          idea.style.transition =
            "opacity 0.42s cubic-bezier(0.19, 1, 0.22, 1), transform 0.42s cubic-bezier(0.19, 1, 0.22, 1)";
          idea.style.opacity = "1";
          idea.style.transform = "translateY(0)";
          three.style.borderTop = "2px solid #444444";
          three.style.color = "#e0d2d273";
        }, 20);
      }, 360);
    } else if (idea.style.display == "block") {
      idea.style.transition =
        "opacity 0.38s cubic-bezier(0.4, 0, 0.2, 1), transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)";
      idea.style.opacity = "0";
      idea.style.transform = "translateY(14px)";

      setTimeout(function () {
        idea.style.display = "none";
        kind.style.opacity = "0";
        kind.style.transform = "translateY(-14px)";
        kind.style.display = "flex";
        setTimeout(function () {
          kind.style.transition =
            "opacity 0.42s cubic-bezier(0.19, 1, 0.22, 1), transform 0.42s cubic-bezier(0.19, 1, 0.22, 1)";
          kind.style.opacity = "1";
          kind.style.transform = "translateY(0)";
          two.style.borderTop = "2px solid #444444";
          two.style.color = "#e0d2d273";
        }, 20);
      }, 360);
    } else {
      hideAll();
    }
  });
}

if (x) {
  x.addEventListener("click", function () {
    hideAll();
  });
}
