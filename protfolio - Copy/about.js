// <!-- *************************************about-hero******************************* -->

document.addEventListener("DOMContentLoaded", function () {
  const reveals = document.querySelectorAll("#about-hero .reveal");
  const image = document.querySelector("#about-hero .zoom-img");

  // Staggered animation for text
  reveals.forEach((el, i) => {
    setTimeout(() => el.classList.add("show"), i * 250);
  });

  // Image zoom animation
  setTimeout(() => {
    if (image) image.classList.add("active");
  }, 700);
});
// <!-- *************************************My Story Section******************************* -->

const storyItems = document.querySelectorAll(
  "#story .story-title, #story .story-text",
);

window.addEventListener("scroll", () => {
  storyItems.forEach((el, i) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      setTimeout(() => el.classList.add("show"), i * 200);
    }
  });
});
// <!-- *************************************skill******************************* -->

const skillSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".bar span");
let skillStarted = false;

window.addEventListener("scroll", () => {
  const top = skillSection.getBoundingClientRect().top;

  if (top < window.innerHeight - 100 && !skillStarted) {
    skillBars.forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
    skillStarted = true;
  }
});
// <!-- *************************************Experience Section (fade + count)*******************************

const expCounter = document.querySelector("#experience .counter");
let expStart = false;

window.addEventListener("scroll", () => {
  const top = expCounter.getBoundingClientRect().top;

  if (top < window.innerHeight - 100 && !expStart) {
    let count = 0;
    const target = +expCounter.dataset.target;

    function update() {
      count += 0.05;
      if (count < target) {
        expCounter.textContent = count.toFixed(1);
        requestAnimationFrame(update);
      } else {
        expCounter.textContent = target + "+";
      }
    }

    update();
    expStart = true;
  }
});
// <!-- *************************************Values Section (card animation)*******************************

const valueBoxes = document.querySelectorAll(".value-box");

window.addEventListener("scroll", () => {
  valueBoxes.forEach((box, i) => {
    const top = box.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      setTimeout(() => {
        box.classList.add("show");
      }, i * 150);
    }
  });
});
