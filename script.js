const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");

const redValue = document.getElementById("redValue");
const greenValue = document.getElementById("greenValue");
const blueValue = document.getElementById("blueValue");

const colorBox = document.getElementById("colorBox");
const rgbText = document.getElementById("rgbText");
const hexText = document.getElementById("hexText");

const randomBtn = document.getElementById("randomBtn");
const saveBtn = document.getElementById("saveBtn");
const savedColors = document.getElementById("savedColors");

const darkBtn = document.getElementById("darkBtn");

function toHex(num) {
  let hex = Number(num).toString(16);
  if (hex.length === 1) {
    hex = "0" + hex;
  }
  return hex.toUpperCase();
}

function updateColor() {
  const r = red.value;
  const g = green.value;
  const b = blue.value;

  redValue.textContent = r;
  greenValue.textContent = g;
  blueValue.textContent = b;

  const rgb = `rgb(${r}, ${g}, ${b})`;
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  colorBox.style.backgroundColor = rgb;
  rgbText.textContent = rgb;
  hexText.textContent = hex;
}

red.addEventListener("input", updateColor);
green.addEventListener("input", updateColor);
blue.addEventListener("input", updateColor);

randomBtn.addEventListener("click", function() {
  red.value = Math.floor(Math.random() * 256);
  green.value = Math.floor(Math.random() * 256);
  blue.value = Math.floor(Math.random() * 256);

  updateColor();
});

saveBtn.addEventListener("click", function() {
  const r = red.value;
  const g = green.value;
  const b = blue.value;

  const rgb = `rgb(${r}, ${g}, ${b})`;
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  const newColor = document.createElement("div");
  newColor.className = "saved-color";
  newColor.style.backgroundColor = rgb;
  newColor.textContent = hex;

  savedColors.appendChild(newColor);
});

updateColor();

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});