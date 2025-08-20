let clicks = 0;
let cps = 0;

const clickDisplay = document.getElementById("clicks");
const cpsDisplay = document.getElementById("cps");
const clickBtn = document.getElementById("clickBtn");
const upgradeList = document.getElementById("upgradeList");

// Render upgrades
function renderUpgrades() {
  upgradeList.innerHTML = "";
  upgrades.forEach((u, i) => {
    const li = document.createElement("li");
    li.className = "upgrade";
    li.innerHTML = `
      <span>${u.name} (+${u.cps}/s) — Cost: ${u.cost}</span>
      <button onclick="buyUpgrade(${i})">Buy</button>
    `;
    upgradeList.appendChild(li);
  });
}

function buyUpgrade(i) {
  const u = upgrades[i];
  if (clicks >= u.cost) {
    clicks -= u.cost;
    cps += u.cps;
    u.cost = Math.floor(u.cost * 1.25); // cost increases
    renderUpgrades();
  }
}

// Click button event
clickBtn.addEventListener("click", (e) => {
  clicks++;

  // Floating +1 effect
  const plusOne = document.createElement("div");
  plusOne.className = "floating-text";
  plusOne.textContent = "+1";
  document.body.appendChild(plusOne);

  const rect = clickBtn.getBoundingClientRect();
  plusOne.style.left = rect.left + rect.width/2 + "px";
  plusOne.style.top = rect.top + "px";

  setTimeout(() => plusOne.remove(), 1000);
});

// Game loop
setInterval(() => {
  clicks += cps;
  clickDisplay.textContent = clicks.toLocaleString();
  cpsDisplay.textContent = cps.toLocaleString();
}, 1000);

renderUpgrades();