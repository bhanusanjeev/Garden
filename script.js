const intro = document.getElementById("intro");
const btn = document.getElementById("enterBtn");
const mapScreen = document.getElementById("mapScreen");
const soonText = document.getElementById("soonText");

// show button after 2s
setTimeout(() => {
  btn.style.opacity = 1;
}, 2000);

// click → show map
btn.onclick = () => {
  intro.classList.remove("show");
  mapScreen.classList.add("show");

  // show final text after map appears
  setTimeout(() => {
    soonText.style.opacity = 1;
  }, 2000);
};
