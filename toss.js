const tossBtn = document.querySelector(".toss-button");
const tossElement = document.querySelector(".toss");

tossBtn.addEventListener("click", toss);

// function toss(){
//     // Reset first
//     tossElement.style.transition = "none";
//     tossElement.style.transform = "rotateX(0deg)";

//   // Start spinning fast (ease-in and constant)
//   setTimeout(() => {
//     tossElement.style.transition = "transform 3s linear";
//     tossElement.style.transform = "rotateX(1440deg)"; // 4 full spins
//   }, 30);

//   // Stop with ease-out and random side after 3s
//   setTimeout(() => {
//     const isHeads = Math.random() < 0.5;
//     const finalRotation = isHeads ? 0 : 180;

//     tossElement.style.transition = "transform 1s ease-out";
//     tossElement.style.transform = `rotateX(${1440 + finalRotation}deg)`; // Continue from previous
//   }, 3030);
// }

function toss() {
  tossElement.classList.remove("flip", "heads-end", "tails-end");
  void tossElement.offsetWidth; // force reflow

  // Start flipping
  tossElement.classList.add("flip");

  // After 3 seconds, remove flip and randomly stop on heads or tails
  setTimeout(() => {
    tossElement.classList.remove("flip");

    // Randomly choose heads or tails without ternary
    const options = ["heads-end", "tails-end"];
    const randomEnd = options[Math.floor(Math.random() * options.length)];
    tossElement.classList.add(randomEnd);
  }, 5000);
}

