let clicks = 0;
let cps = 0;

const clickDisplay = document.getElementById("clicks");
const cpsDisplay = document.getElementById("cps");
const clickBtn = document.getElementById("clickBtn");
const upgradeList = document.getElementById("upgradeList");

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
    u.cost = Math.floor(u.cost * 1.2); // increase cost
    renderUpgrades();
  }
}

clickBtn.addEventListener("click", () => {
  clicks++;
});

setInterval(() => {
  clicks += cps;
  clickDisplay.textContent = clicks;
  cpsDisplay.textContent = cps;
}, 1000);

renderUpgrades();
