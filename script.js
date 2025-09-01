// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const content = document.getElementById("content");

  setTimeout(() => {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
      content.style.display = "block";
    }, 800);
  }, 2500);
});

// Dark / Light Mode Toggle
const toggleContainer = document.getElementById("mode-toggle-container");
const toggleBtn = document.getElementById("mode-toggle");
const toggleCircle = toggleBtn.querySelector(".toggle-circle");
const toggleText = document.getElementById("mode-text");

toggleContainer.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    toggleText.textContent = "Light";
    toggleCircle.textContent = "☀️";
  } else {
    toggleText.textContent = "Dark";
    toggleCircle.textContent = "🌙";
  }
});

// Mobile hamburger toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.style.display = (navLinks.style.display === "flex") ? "none" : "flex";
});
