// --- 1. THE BAR SHELF (Selecting Elements) ---
const box = document.getElementById("color-box");
const powerButton = document.getElementById("power-btn");
const buttonRow = document.querySelector(".button-row");
const counterDisplay = document.getElementById("counter-display");

// --- 2. THE INVENTORY (Arrays) ---
const colors = ["lightblue", "lightgreen", "lightpink", "orange", "cyan"];
const dojoImages = [
  "dojo-day.png",
  "dojo-neon.png",
  "dojo-alley.png",
  "dojo-spirit.png",
];

// --- 3. THE TICKERS (Variables) ---
let count = 0;
let colorIndex = 0;
let imageIndex = 0;

// --- 4. THE RECIPES (Functions) ---

// MASTER POWER: Toggles the whole UI on/off
function togglePower() {
  if (buttonRow.style.display === "none") {
    buttonRow.style.display = "flex";
    box.style.display = "flex";
    box.innerHTML = "George you turn me on"; // Your custom touch
    powerButton.innerHTML = "Power OFF";
    powerButton.style.backgroundColor = "#e10303";
  } else {
    buttonRow.style.display = "none";
    box.style.display = "none";
    powerButton.innerHTML = "Power ON";
    powerButton.style.backgroundColor = "#4caf50";
  }
}

// THE LOOP: Mission 2 requirement - iterating through images
function loopDojoBackground() {
  // Logic: Checking every 'bottle' in the array
  for (let i = 0; i < dojoImages.length; i++) {
    console.log("Dojo Vibe check: " + i);
  }

  imageIndex = (imageIndex + 1) % dojoImages.length; // Moves to next image
  document.body.style.backgroundImage = "url('" + dojoImages[imageIndex] + "')";
}

// THE COUNTER: Updates clicks and changes text color (Logic/Comparative)
function updateCounter(amount) {
  if (amount === 0) count = 0;
  else count += amount;

  counterDisplay.innerHTML = "Button clicks: " + count;

  // Change colors based on intensity
  if (count > 10) counterDisplay.style.color = "red";
  else if (count > 5) counterDisplay.style.color = "orange";
  else counterDisplay.style.color = "black";
}

// --- 5. THE SERVICE (Event Listeners) ---

// Use a wrapper function so every click changes the counter AND the background
function handleInteraction() {
  updateCounter(1);
  loopDojoBackground();
}

powerButton.addEventListener("click", togglePower);

document.getElementById("change-color-btn").addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % colors.length;
  box.style.backgroundColor = colors[colorIndex];
  handleInteraction();
});

document.getElementById("change-text-btn").addEventListener("click", () => {
  box.innerHTML = "Dojo Master Skills!";
  handleInteraction();
});

document
  .getElementById("vibe-btn")
  .addEventListener("click", handleInteraction);

document.getElementById("double-btn").addEventListener("click", () => {
  count = count * 2; // Arithmetic (Multiplication)
  updateCounter(0); // Refresh display
  loopDojoBackground();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  location.reload(); // Quickest way to reset everything to day 1
});
