const slider = document.getElementById("sliderSecOne");
const boxes = document.querySelectorAll(".boxSecOne");
const prevBtn = document.getElementById("prevSecOne");
const nextBtn = document.getElementById("nextSecOne");
let index = 0;

function updateSlider() {
  const offset = index * (291 + 16); // box width + gap
  slider.style.transform = `translateX(-${offset}px)`;
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % boxes.length;
  updateSlider();
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + boxes.length) % boxes.length;
  updateSlider();
});

window.addEventListener("resize", updateSlider);
updateSlider();

function updateBackgroundSize() {
  const width = window.innerWidth;
  const secOne = document.querySelector(".S1");
  const secTwo = document.querySelector(".section-two");
  const secThree = document.querySelector(".section-three");

  // Check if width is 1200px or larger
  if (width >= 1200) {
    secOne.style.backgroundSize = "100% auto";
    secTwo.style.backgroundSize = "100% auto";
    secThree.style.backgroundSize = "100% auto";
  }
  // Between 1200px and 576px, background-size increases dynamically
  else if (width >= 360) {
    let scaleSix = 100 + ((1200 - width) / (1200 - 576)) * 60; // Calculate scale dynamically (100% to 140%)
    let scaleEight = 100 + ((1200 - width) / (1200 - 576)) * 100;
    secOne.style.backgroundSize = `${scaleSix}% auto`;
    secTwo.style.backgroundSize = `${scaleEight}% auto`;
    secThree.style.backgroundSize = `${scaleEight}% auto`;
  }
  // For widths smaller than 576px, set to a default of 140%
  else {
    secOne.style.backgroundSize = "160% auto";
    secTwo.style.backgroundSize = "200% auto";
    secThree.style.backgroundSize = "200% auto";
  }
}

// Run the function on window load and resize
window.addEventListener("resize", updateBackgroundSize);
window.addEventListener("load", updateBackgroundSize);

const slider2 = document.querySelector(".slider");
const nextBtn2 = document.getElementById("next");
const prevBtn2 = document.getElementById("prev");

function updateActive() {
  const slides = slider2.querySelectorAll(".GALERIE-IMG");
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[0].classList.add("active");
}

nextBtn2.onclick = () => {
  const current = slider2.querySelector(".GALERIE-IMG:first-child");
  current.classList.remove("active");
  setTimeout(() => {
    slider2.append(current);
    updateActive();
  }, 500);
};

prevBtn2.onclick = () => {
  const last = slider2.querySelector(".GALERIE-IMG:last-child");
  last.querySelector("img").classList.remove("active");
  slider2.prepend(last);
  setTimeout(() => {
    updateActive();
  }, 500); // scurt delay pentru a permite DOM-ului să actualizeze poziția
};

updateActive();

let startX = 0;

slider2.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

slider2.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextBtn2.click();
  else if (endX - startX > 50) prevBtn2.click();
});

const slider3 = document.getElementById("sliderSecThree");
const boxes3 = document.querySelectorAll(".boxSecThree");
const prevBtn3 = document.getElementById("prevSecThree");
const nextBtn3 = document.getElementById("nextSecThree");
let index3 = 0;

function updateSlider3() {
  const offset = index3 * (291 + 16); // box width + gap
  slider3.style.transform = `translateX(-${offset}px)`;
}

nextBtn3.addEventListener("click", () => {
  index3 = (index3 + 1) % boxes3.length;
  updateSlider3();
});

prevBtn3.addEventListener("click", () => {
  index3 = (index3 - 1 + boxes3.length) % boxes3.length;
  updateSlider3();
});

window.addEventListener("resize", updateSlider3);
updateSlider3();

let mapOptions = {
  center: [44.39248, 26.115392],
  zoom: 14,
};

let map = new L.map("map", mapOptions);
let layer = new L.TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
layer.addTo(map);

let marker = new L.Marker([44.39248, 26.115392]);
marker.addTo(map);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

L.circle([44.39248, 26.115392], {
  radius: 600, // in meters
  color: "#378ccd",
  fillColor: "#378ccd",
  fillOpacity: 0.1,
}).addTo(map);
