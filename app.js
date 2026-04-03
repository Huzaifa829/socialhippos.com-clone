const hamburger = document.querySelector(".hamburger");
const sideMenuOverlay = document.querySelector(".side-menu-overlay");
const sideMenuLeft = document.querySelector(".side-menu-left");

hamburger.addEventListener("click", function () {
  console.log("working");

  hamburger.classList.toggle("nav-active");
  sideMenuOverlay.classList.toggle("side-menu-overlay-active");
  sideMenuLeft.classList.toggle("side-menu-active");
});

const loader = document.querySelector("#placeholder-loading");
setTimeout(() => {
  loader.style.scale = "0";
  loader.style.pointerEvents = "none";
}, 100); // 100ms delay for rendering effect


const allRedirectLinks = document.querySelectorAll("a");

allRedirectLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // Stop default redirect

    const targetURL = this.getAttribute("href"); // Get link URL

    // 👇 Show the loader (scale 4)
    loader.style.scale = "4";
    loader.style.pointerEvents = "auto";

    // Wait for animation, then redirect
    setTimeout(() => {
      window.location.href = targetURL;
    }, 700);
    setTimeout(() => {
      loader.style.scale = "0";
      loader.style.pointerEvents = "none";
    }, 700);
  });
});

const slides = document.querySelectorAll(".slide");
const rightBtn = document.getElementById("rightBtn");
let currentIndex = 0;

rightBtn.addEventListener("click", () => {
  if (currentIndex < slides.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0; // optional: loop back to start
  }

  slides.forEach((slide, index) => {
    slide.style.transform = `translateX(-${100 * currentIndex}%)`;
  });
});
