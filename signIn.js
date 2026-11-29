let Title = document.querySelector(".title");
Title.style.cursor = "pointer";
Title.addEventListener("click", () => {
  window.location.href = "sign-in.html";
});

let signInButton = document.querySelector(".button-sign-in");
let signUpButton = document.querySelector(".button-sign-up");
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

window.addEventListener("DOMContentLoaded", () => {
  let savedEmail = localStorage.getItem("userEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
    signInButton.classList.add("show");
    signUpButton.classList.add("show");
  }
});

inputs.forEach((e) => {
  e.addEventListener("click", () => {
    signInButton.classList.add("show");
    setTimeout(() => {
      signUpButton.classList.add("show");
    }, 100);
  });
});

const dialog = document.getElementById("myAlert");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.querySelector(".closeBtn");
let body = document.querySelector("body");

if (closeBtn && dialog) {
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dialog.close();
  });
}

if (dialog) {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      dialog.close();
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
      dialog.showModal();
    }
  });
}

if (signUpButton) {
  signUpButton.addEventListener("click", (e) => {
    e.preventDefault();
    let emailValue = emailInput.value;
    let check = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (check.test(emailValue)) {
      localStorage.setItem("userEmail", emailValue);
      window.location.href = "GHOST.html";
    } else {
      dialog.showModal();
    }
  });
}
