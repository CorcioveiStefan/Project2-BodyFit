const hamburger = document.querySelector("#N-HAM-Btn");
const navLinks = document.querySelector(".N-A");
const navHamburgerImg = document.getElementsByClassName("N-HAM-IMG")[0];
const overlay = document.getElementsByClassName("overlay")[0];

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("N-A-OPEN");
  navHamburgerImg.classList.toggle("N-HAM-IMG-ROTATE"); // Toggle the rotation class
  const isOpen = overlay.classList.toggle("overlay-open");

  if (isOpen) {
    overlay.style.zIndex = 2;
    hamburger.style.background = "yellow";
  } else {
    hamburger.style.background = "transparent";
    // așteaptă finalul tranziției (500ms) înainte să setezi z-index la -1
    setTimeout(() => {
      overlay.style.zIndex = -1;
    }, 500);
  }

  // Change the image source when clicked
  if (navHamburgerImg.src.includes("hamburgerGalben")) {
    navHamburgerImg.src = "/Assets/hamburgerOriginal.png"; // Set the new image source (close icon)
  } else {
    navHamburgerImg.src = "/Assets/hamburgerGalben.png"; // Set the original image source (menu icon)
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 992) {
    overlay.classList.remove("overlay-open");
    overlay.style.zIndex = -1;
    navLinks.classList.remove("N-A-OPEN");
    hamburger.style.background = "transparent";
    navHamburgerImg.classList.remove("N-HAM-IMG-ROTATE");
    navHamburgerImg.src = "/Assets/hamburgerGalben.png";
  }
});
