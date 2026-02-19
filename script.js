const page = document.getElementById("page");
const text = document.getElementById("text");

const redB = document.getElementById("redB");
const plusB = document.getElementById("plusB");
const minusB = document.getElementById("minusB");

// Change page background to red
redB.addEventListener("click", () => {
  page.className = "bg-red-600 transition-all duration-300";
});

// Font size control
let size = 24;

plusB.addEventListener("click", () => {
  size += 4;
  text.style.fontSize = size + "px";
});

minusB.addEventListener("click", () => {
  size -= 4;
  if (size < 12) size = 12;
  text.style.fontSize = size + "px";
});
