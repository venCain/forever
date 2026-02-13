// Show Valentine message
function showMessage() {
  document.getElementById("specialMessage").classList.remove("hidden");
}

// Promise button click
let heartsCreated = false;

function showFinal() {
  document.getElementById("finalMessage").classList.remove("hidden");

  if (!heartsCreated) {
    generateHearts();
    heartsCreated = true;
  }
}

// Heart generator
function generateHearts() {
  for (let i = 0; i < 40; i++) {
    let heart = document.createElement("div");
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
    heart.style.animationDelay = Math.random() * 2 + "s";

    document.body.appendChild(heart);

    // Remove heart after animation ends (clean)
    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
}


// Slideshow
let slides = document.querySelectorAll(".slide");
let currentIndex = 0;

setInterval(() => {
  if (slides.length > 0) {
    slides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add("active");
  }
}, 3000);
