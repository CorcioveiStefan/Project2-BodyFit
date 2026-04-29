const slider = document.querySelector(".slider");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

function updateActive() {
  const imgs = slider.querySelectorAll("img");
  imgs.forEach((img) => img.classList.remove("active"));
  imgs[0].classList.add("active");
}

nextBtn.onclick = () => {
  const current = slider.querySelector("img:first-child");
  current.classList.remove("active");
  setTimeout(() => {
    slider.append(current);
    updateActive();
  }, 500);
};

prevBtn.onclick = () => {
  const last = slider.querySelector("img:last-child");
  last.classList.add("active");
  slider.prepend(last);
  const current = slider.querySelectorAll("img")[1];
  current.classList.remove("active");
  setTimeout(updateActive, 500);
};

updateActive(); // inițializează prima imagine activă
