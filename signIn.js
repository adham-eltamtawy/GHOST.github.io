let Title = document.querySelector(".title");
let sign = document.querySelector(".sign");
let hi = document.querySelector(".hireviewers");

Title.style.cursor = "pointer";
Title.addEventListener("click", () => {
  window.location.href = "GHOST.html";
});

let signInButton = document.querySelector(".button-sign-in");
let signUpButton = document.querySelector(".reviewers");
let inputs = document.querySelectorAll(".input");
let emailInput = document.querySelector("input[type='email']");

window.addEventListener("DOMContentLoaded", () => {
  let savedEmail = localStorage.getItem("userEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
    signInButton.style.opacity = "1";
    signInButton.style.pointerEvents = "auto";
    signInButton.style.transform = "translateX(0)";
    signUpButton.style.opacity = "1";
    signUpButton.style.pointerEvents = "auto";
    signUpButton.style.transform = "translateX(0)";
  }
});

inputs.forEach((e) => {
  e.addEventListener("click", () => {
    signInButton.style.opacity = "1";
    signInButton.style.pointerEvents = "auto";
    signInButton.style.transform = "translateX(0)";
    signUpButton.style.transition = "all 0.3s ease";
    signUpButton.style.transform = "translateX(0)";
    signUpButton.style.opacity = "1";
    signUpButton.style.pointerEvents = "auto";
  });
});

const dialog = document.getElementById("myAlert");
const closeBtn = document.querySelector(".closeBtn");

function openAlert() {
  dialog.showModal();
  setTimeout(() => {
    dialog.classList.add("show");
  }, 10);
}

function closeAlert() {
  dialog.classList.remove("show");
  setTimeout(() => {
    dialog.close();
  }, 400);
}

if (closeBtn && dialog) {
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeAlert();
  });
}

if (dialog) {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      closeAlert();
    }
  });
}

if (signInButton) {
  signInButton.addEventListener("click", (e) => {
    e.preventDefault();
    let emailValue = emailInput.value;
    let check = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (check.test(emailValue)) {
      localStorage.setItem("userEmail", emailValue);
      window.location.href = "GHOST.html";
    } else {
      openAlert();
    }
  });
}

function hireviewers() {
  hi.style.display = "block";
  setTimeout(() => {
    hi.style.opacity = "0.3";
    setTimeout(() => {
      hi.style.opacity = "0.7";
      setTimeout(() => {
        hi.style.opacity = "1";
      }, 50);
    }, 50);
  }, 50);
}

if (signUpButton) {
  signUpButton.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.setItem("userEmail", "reviewer@gmail.com");
    sign.style.transition = "opacity 0.3s ease";
    sign.style.opacity = "0";
    setTimeout(() => {
      sign.style.display = "none";
      hireviewers();
      setTimeout(() => {
        window.location.href = "GHOST.html";
      }, 1000);
    }, 300);
  });
}
