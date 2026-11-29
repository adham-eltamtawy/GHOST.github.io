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
let body = document.querySelector("body");
let idea = document.querySelector("#idea");
let back = document.querySelector(".back");
let one = document.querySelector("#one");
let two = document.querySelector("#two");
let three = document.querySelector("#three");
let four = document.querySelector("#four");
let five = document.querySelector("#five");
let textarea = document.querySelector("textarea");
let x = document.querySelector(".x");
let Name = document.querySelector("#name");
let untitled = document.querySelector("#untitled");
let newbox = document.querySelector(".newbox");

window.addEventListener("DOMContentLoaded", function () {
  if (button) {
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
    button.style.transform = "translateY(0)";
  }
  if (inf) {
    inf.style.height = "100vh";
  }
  if (projects) {
    projects.classList.add("active");
  }

  let savedType = localStorage.getItem("projectType");
  let savedIdea = localStorage.getItem("idea");
  let savedTitle = localStorage.getItem("title");

  if (
    newbox &&
    (savedTitle != null || savedIdea != null || savedType != null)
  ) {
    newbox.classList.add("home-card");
    box.parentElement.insertBefore(newbox, box.nextSibling);
    newbox.style.display = "inline-block";
    newbox.style.opacity = "1";
    newbox.innerHTML =
      '<div class="row">' +
      "<h3>" +
      savedTitle +
      "</h3>" +
      "<span>" +
      savedType +
      "</span>" +
      "</div>" +
      '<p class="p" style="font-size: 14px;">' +
      savedIdea +
      "</p>";
  }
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
    window.location.href = "Game.html";
  });
}

if (button) {
  button.addEventListener("click", function () {
    if (projects) projects.classList.remove("active");
  });
}

if (plus) {
  plus.addEventListener("click", function () {
    box.style.display = "none";
    title.style.display = "none";
    button.style.display = "none";
    header.style.display = "none";
    footer.style.display = "none";
    newbox.style.display = "none";
    idea.style.display = "none";
    if (inf) {
      inf.style.display = "block";
      inf.style.opacity = "1";
      inf.style.height = "100vh";
      inf.style.zIndex = "9999";
    }
  });
}

if (soft) {
  soft.addEventListener("click", function () {
    localStorage.setItem("projectType", "software");
    soft.style.border = "2px solid white";
    soft.style.opacity = "1";
    soft.style.backgroundColor = "#242424";
    soft.style.transform = "scale(0.96)";

    hard.style.border = "1px solid gray";
    hard.style.opacity = "0.7";
    hard.style.backgroundColor = "";

    setTimeout(function () {
      soft.style.transform = "translateY(-4px) scale(1.02)";
    }, 150);

    setTimeout(function () {
      hard.style.transform = "translateY(-4px) scale(1.02)";
      setTimeout(function () {
        kind.style.transition = "opacity 0.3s ease";
        kind.style.opacity = "0";
        setTimeout(function () {
          kind.style.display = "none";
          idea.style.opacity = "0";
          idea.style.display = "block";
          idea.style.height = "100vh";
          setTimeout(function () {
            idea.style.transition = "opacity 0.3s ease";
            idea.style.opacity = "1";
            two.style.borderTop = "2px solid white";
            two.style.color = "#e0d2d2";
          }, 10);
        }, 300);
      }, 100);
    }, 150);
  });
}

if (hard) {
  hard.addEventListener("click", function () {
    hard.style.border = "2px solid white";
    hard.style.opacity = "1";
    localStorage.setItem("projectType", "hardware");
    hard.style.backgroundColor = "#242424";
    hard.style.transform = "scale(0.96)";

    soft.style.border = "1px solid gray";
    soft.style.opacity = "0.7";
    soft.style.backgroundColor = "";

    setTimeout(function () {
      hard.style.transform = "translateY(-4px) scale(1.02)";
      setTimeout(function () {
        kind.style.transition = "opacity 0.3s ease";
        kind.style.opacity = "0";
        setTimeout(function () {
          kind.style.display = "none";
          idea.style.opacity = "0";
          idea.style.display = "block";
          idea.style.height = "100vh";
          setTimeout(function () {
            idea.style.transition = "opacity 0.3s ease";
            idea.style.opacity = "1";
            two.style.borderTop = "2px solid white";
            two.style.color = "#e0d2d2";
          }, 10);
        }, 300);
      }, 100);
    }, 150);
  });
}

textarea.addEventListener("input", function () {
  localStorage.setItem("idea", textarea.value);
});
untitled.addEventListener("input", function () {
  localStorage.setItem("title", untitled.value);
});

if (next) {
  next.addEventListener("click", function () {
    if (Name.style.display == "block") {
      if (untitled.value == "") {
        localStorage.setItem("title", "untitled");
      } else {
        localStorage.setItem("title", untitled.value);
      }
      window.location.href = "projects.html";
    } else if (idea.style.display == "block") {
      localStorage.setItem("idea", textarea.value);
      idea.style.transition = "opacity 0.3s ease";
      idea.style.opacity = "0";
      setTimeout(function () {
        idea.style.display = "none";
        three.style.borderTop = "2px solid white";
        three.style.color = "#e0d2d2";
        Name.style.opacity = "0";
        Name.style.display = "block";
        Name.style.height = "100vh";
        if (newbox) {
          Name.appendChild(newbox);
          newbox.classList.remove("home-card");
          newbox.style.display = "inline-block";
          newbox.style.opacity = "1";
          newbox.innerHTML =
            '<div class="row">' +
            "<h3>" +
            untitled.value +
            "</h3>" +
            "<span>" +
            localStorage.getItem("projectType") +
            "</span>" +
            "</div>" +
            '<p class="p" style="font-size: 14px;">' +
            localStorage.getItem("idea") +
            "</p>";
        }
        setTimeout(function () {
          Name.style.transition = "opacity 0.3s ease";
          Name.style.opacity = "1";
        }, 10);
      }, 300);
    } else if (kind.style.display != "none") {
      kind.style.transition = "opacity 0.3s ease";
      kind.style.opacity = "0";

      setTimeout(function () {
        kind.style.display = "none";
        idea.style.opacity = "0";
        idea.style.display = "block";
        idea.style.height = "100vh";

        setTimeout(function () {
          idea.style.transition = "opacity 0.3s ease";
          idea.style.opacity = "1";
          two.style.borderTop = "2px solid white";
          two.style.color = "#e0d2d2";
        }, 10);
      }, 300);
    }
  });
}

if (back) {
  back.addEventListener("click", function () {
    if (Name.style.display == "block") {
      Name.style.transition = "opacity 0.3s ease";
      Name.style.opacity = "0";

      setTimeout(function () {
        Name.style.display = "none";
        idea.style.opacity = "0";
        idea.style.display = "block";
        idea.style.height = "100vh";

        setTimeout(function () {
          idea.style.transition = "opacity 0.3s ease";
          idea.style.opacity = "1";
          three.style.borderTop = "2px solid #444444";
          three.style.color = "#e0d2d273";
        }, 10);
      }, 300);
    } else if (idea.style.display == "block") {
      idea.style.transition = "opacity 0.3s ease";
      idea.style.opacity = "0";

      setTimeout(function () {
        idea.style.display = "none";
        kind.style.opacity = "0";
        kind.style.display = "block";
        kind.style.height = "100vh";

        setTimeout(function () {
          kind.style.transition = "opacity 0.3s ease";
          kind.style.opacity = "1";
          two.style.borderTop = "2px solid #444444";
          two.style.color = "#e0d2d273";
        }, 10);
      }, 300);
    }
  });
}

if (x) {
  x.addEventListener("click", function () {
    window.location.href = "projects.html";
  });
}
