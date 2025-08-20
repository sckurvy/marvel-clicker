// Marvel characters & villains, ordered roughly by power level.
// Cost and CPS scale with power.
const upgrades = [
  // Street-level heroes
  { name: "Hawkeye", cost: 10, cps: 1 },
  { name: "Black Widow", cost: 50, cps: 5 },
  { name: "Punisher", cost: 100, cps: 10 },
  { name: "Daredevil", cost: 200, cps: 20 },
  { name: "Luke Cage", cost: 400, cps: 40 },
  { name: "Iron Fist", cost: 800, cps: 80 },

  // Core Avengers
  { name: "Captain America", cost: 1500, cps: 150 },
  { name: "Spider-Man", cost: 2500, cps: 250 },
  { name: "Iron Man", cost: 4000, cps: 400 },
  { name: "War Machine", cost: 6000, cps: 600 },
  { name: "Falcon", cost: 8000, cps: 800 },

  // Heavy hitters
  { name: "Thor", cost: 12000, cps: 1200 },
  { name: "Hulk", cost: 18000, cps: 1800 },
  { name: "She-Hulk", cost: 22000, cps: 2200 },
  { name: "Black Panther", cost: 26000, cps: 2600 },
  { name: "Doctor Strange", cost: 32000, cps: 3200 },

  // Cosmic heroes
  { name: "Silver Surfer", cost: 40000, cps: 4000 },
  { name: "Captain Marvel", cost: 50000, cps: 5000 },
  { name: "Adam Warlock", cost: 60000, cps: 6000 },
  { name: "Nova", cost: 75000, cps: 7500 },

  // Guardians
  { name: "Star-Lord", cost: 85000, cps: 8500 },
  { name: "Gamora", cost: 90000, cps: 9000 },
  { name: "Drax", cost: 95000, cps: 9500 },
  { name: "Rocket Raccoon", cost: 100000, cps: 10000 },
  { name: "Groot", cost: 110000, cps: 11000 },
  { name: "Mantis", cost: 120000, cps: 12000 },

  // Villains — scaling higher
  { name: "Loki", cost: 150000, cps: 15000 },
  { name: "Ultron", cost: 200000, cps: 20000 },
  { name: "Red Skull", cost: 250000, cps: 25000 },
  { name: "Killmonger", cost: 280000, cps: 28000 },
  { name: "Hela", cost: 320000, cps: 32000 },

  // Big villains
  { name: "Magneto", cost: 400000, cps: 40000 },
  { name: "Mystique", cost: 420000, cps: 42000 },
  { name: "Juggernaut", cost: 450000, cps: 45000 },
  { name: "Sabretooth", cost: 480000, cps: 48000 },
  { name: "Apocalypse", cost: 520000, cps: 52000 },

  // More cosmic villains
  { name: "Dormammu", cost: 600000, cps: 60000 },
  { name: "Kang the Conqueror", cost: 700000, cps: 70000 },
  { name: "Thanos", cost: 900000, cps: 90000 },
  { name: "Dark Phoenix", cost: 1200000, cps: 120000 },
  { name: "Galactus", cost: 2000000, cps: 200000 },
  { name: "The Living Tribunal", cost: 5000000, cps: 500000 },
  { name: "Beyonder", cost: 10000000, cps: 1000000 },
  { name: "One-Above-All", cost: 99999999, cps: 9999999 },
];

// If you want exactly 100+, fill with alternate versions/teams:
const extras = [
  "Miles Morales", "Gwen Stacy (Spider-Gwen)", "Venom", "Carnage", "Green Goblin",
  "Sandman", "Electro", "Mysterio", "Vulture", "Kingpin",
  "Professor X", "Cyclops", "Jean Grey", "Storm", "Beast", "Colossus", "Nightcrawler",
  "Wolverine", "Deadpool", "Cable", "Domino",
  "Blade", "Ghost Rider", "Moon Knight", "Shang-Chi", "Eternals (Ikaris)", "Eternals (Sersi)",
  "Quicksilver", "Scarlet Witch", "Vision", "Nick Fury", "Phil Coulson",
  "Okoye", "Shuri", "Wong", "America Chavez", "Kate Bishop", "Yelena Belova",
  "Namor", "Kraven", "Taskmaster", "Baron Zemo", "Abomination",
];

extras.forEach((name, i) => {
  upgrades.push({
    name,
    cost: 300000 + i * 10000,
    cps: 30000 + i * 2000,
  });
});
