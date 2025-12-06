/* ============================================================
   PET DATA (version propre)
============================================================ */
const petsData = [

  // ===== EXCLUSIVE PETS =====
  { name: "Rebirth Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Tutel", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Fire Dominus", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Magic Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Storm Wisp", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Storm Striker", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Flying Gumdrop", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Licorice Demon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Sugar Serpent", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Hell Guardian", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Magma Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Dark Angel", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Sinner’s Soul", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Blazing Egg", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Solar Egg", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Boneca Ambalabu", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Luxury Egg", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Lirili Larila", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Bobrito Bandito", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Shadow Ninja", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Sakura Butterfly", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Samurai Dragon", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Glitched Butterfly", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Glitched Mimic", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Glitched Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Deceiful Eye", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Treasure Mimic", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Pirate Octopus", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Pirate Parrot", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Sakura Kitsune", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Player Dominus", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Galaxy Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Drone Bee", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Chaos Bat", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Classic UFO", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Chaos Shock", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Chaos Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Dynamite Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Party Firework", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Party Hydra", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Spaceship", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Party Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Speaker", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Fly Note", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Piano Dragon", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Obsidian Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Fall Dominus", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Fall Hydra", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Fall Star", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Star Shard", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Obsidian Flower", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Obsidian Dragon", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Obsidian Star", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Spider Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Midnight Wailer", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Evil Witch", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Hacker Dragon", type: "exclusive", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Goldy Axolotl", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Cerberus", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Atlantis Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Bloom Shard", type: "exclusive", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Test Xios", type: "exclusive", NORMAL: true, GOLDEN: true, TOXIC: true, GALAXY: true },

  // ===== LIMITED PETS =====
  { name: "Easter Dog", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: true, GALAXY: false },
  { name: "Carrot Golem", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Choco Chick", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Easter Bunny", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "5M Ballon", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Blossom Bunny", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "5M Cupcake", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "5M Hexagon", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Chick Bunny", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Carrots Trio", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Bunny Dominus", type: "limited", NORMAL: false, GOLDEN: true, TOXIC: false, GALAXY: false },
  { name: "15M Unicorn", type: "limited", NORMAL: false, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "25M Dragon", type: "limited", NORMAL: true, GOLDEN: true, TOXIC: false, GALAXY: false },
  { name: "Magic Egg", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: true, GALAXY: false },
  { name: "Bee", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Spring Butterfly", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: false, GALAXY: false },
  { name: "Chocolate Dragon", type: "limited", NORMAL: true, GOLDEN: false, TOXIC: true, GALAXY: false },
  { name: "50M Star Dragon", type: "limited", NORMAL: true, GOLDEN: true, TOXIC: false, GALAXY: false },
  { name: "Party Pineapple", type: "limited", NORMAL: true, GOLDEN: true, TOXIC: false, GALAXY: false },
  { name: "Pineapple Overlord", type: "limited", NORMAL: true, GOLDEN: true, TOXIC: false, GALAXY: true },
  { name: "90M Shock", type: "limited", NORMAL: true, GOLDEN: true, TOXIC: true, GALAXY: false }

];

// Copie filtrable
let filteredPets = [...petsData];

/* ============================================================
   ELEMENTS HTML
============================================================ */
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const missingFilterBtn = document.getElementById("missingFilter");
const resetBtn = document.getElementById("resetFilters");
const missingOptions = document.getElementById("missingOptions");
const modeToggle = document.getElementById("toggleMode");

let missingFilterActive = false;

/* ============================================================
   BUILD TABLE HEADER (s'adapte selon filtres)
============================================================ */
function buildHeader() {
  const headerRow = document.getElementById("tableHeader");
  headerRow.innerHTML = "";

  // colonne Name
  const thName = document.createElement("th");
  thName.textContent = "Name";
  headerRow.appendChild(thName);

  // versions
  const versions = ["NORMAL", "GOLDEN", "TOXIC", "GALAXY"];
  const colors = ["head-normal", "head-golden", "head-toxic", "head-galaxy"];

  versions.forEach((v, i) => {

    // si mode Missing Versions → n'afficher que colonnes cochées
    if (missingFilterActive) {
      const cb = document.querySelector(`input[value="${v}"]`);
      if (!cb.checked) return;
    }

    const th = document.createElement("th");
    th.textContent = v.charAt(0) + v.slice(1).toLowerCase();
    th.classList.add(colors[i]);
    headerRow.appendChild(th);
  });
}

/* ============================================================
   UPDATE STATS PANEL
============================================================ */
/* ============================================================
   UPDATE STATS PANEL (avec compteur total pets affichés)
============================================================ */
function updateStats() {
  let missingNormal = 0, missingGolden = 0, missingToxic = 0, missingGalaxy = 0;

  filteredPets.forEach(pet => {
    if (!pet.NORMAL) missingNormal++;
    if (!pet.GOLDEN) missingGolden++;
    if (!pet.TOXIC) missingToxic++;
    if (!pet.GALAXY) missingGalaxy++;
  });

  document.getElementById("statNormal").textContent = missingNormal;
  document.getElementById("statGolden").textContent = missingGolden;
  document.getElementById("statToxic").textContent = missingToxic;
  document.getElementById("statGalaxy").textContent = missingGalaxy;

  document.getElementById("totalMissing").textContent =
    missingNormal + missingGolden + missingToxic + missingGalaxy;

  // --- NOUVEAU : compteur total pets affichés
  let totalPets = filteredPets.length;
  if (!document.getElementById("totalPets")) {
    const statsPanel = document.getElementById("statsPanel");
    const div = document.createElement("div");
    div.id = "totalPets";
    div.style.marginTop = "8px";
    div.style.fontWeight = "bold";
    statsPanel.appendChild(div);
  }
  document.getElementById("totalPets").textContent = `Total Pets Displayed: ${totalPets}`;
}


/* ============================================================
   DISPLAY PETS IN TABLE
============================================================ */
function displayPets() {
  const tbody = document.querySelector("#petsTable tbody");
  tbody.innerHTML = "";

  filteredPets.forEach(pet => {
    const tr = document.createElement("tr");

    // Name
    const nameTd = document.createElement("td");
    nameTd.textContent = pet.name;
    tr.appendChild(nameTd);

    // Versions
    const versions = ["NORMAL", "GOLDEN", "TOXIC", "GALAXY"];

    versions.forEach(v => {

      if (missingFilterActive) {
        const cb = document.querySelector(`input[value="${v}"]`);
        if (!cb.checked) return;
      }

      const td = document.createElement("td");
      td.innerHTML = pet[v]
        ? `<span class="yes">✔</span>`
        : `<span class="no">✘</span>`;
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  updateStats();
}

/* ============================================================
   APPLY FILTERS
============================================================ */
function applyFilters() {

  const searchValue = searchInput.value.toLowerCase();
  const typeValue = typeFilter.value;

  // ---- Filtre search + type ----
  filteredPets = petsData.filter(pet => {
    const matchName = pet.name.toLowerCase().includes(searchValue);
    const matchType = typeValue === "" || pet.type === typeValue;
    return matchName && matchType;
  });


  // ---- Filtre Missing Versions (CORRIGÉ) ----
  if (missingFilterActive) {

    // versions cochées
    const selectedVersions = [...document.querySelectorAll("#missingOptions input:checked")]
      .map(cb => cb.value);

    // si aucune case n’est cochée → ne rien filtrer
    if (selectedVersions.length > 0) {

      filteredPets = filteredPets.filter(pet => {
        // On garde le pet SI au moins une version cochée est manquante (false)
        return selectedVersions.some(version => pet[version] === false);
      });

    }
  }

  buildHeader();
  displayPets();
}


/* ============================================================
   EVENT — SEARCH
============================================================ */
searchInput.addEventListener("input", applyFilters);

/* ============================================================
   EVENT — TYPE FILTER
============================================================ */
typeFilter.addEventListener("change", applyFilters);

/* ============================================================
   EVENT — MISSING FILTER BUTTON
============================================================ */
missingFilterBtn.addEventListener("click", () => {
  missingFilterActive = !missingFilterActive;
  missingFilterBtn.classList.toggle("active");

  if (missingFilterActive) {
    missingOptions.classList.remove("hidden");
  } else {
    missingOptions.classList.add("hidden");
  }

  applyFilters();
});

/* ============================================================
   EVENT — SUB FILTER CHECKBOXES
============================================================ */
document.querySelectorAll("#missingOptions input").forEach(cb => {
  cb.addEventListener("change", applyFilters);
});

/* ============================================================
   EVENT — RESET BUTTON
============================================================ */
resetBtn.addEventListener("click", () => {

  // Reset search
  searchInput.value = "";

  // Reset type
  typeFilter.value = "";

  // Reset missing filter
  missingFilterActive = false;
  missingFilterBtn.classList.remove("active");
  missingOptions.classList.add("hidden");

  // Uncheck all
  document.querySelectorAll("#missingOptions input").forEach(cb => cb.checked = false);

  // Reset data
  filteredPets = [...petsData];

  buildHeader();
  displayPets();
});

/* ============================================================
   DARK MODE — iOS SWITCH
============================================================ */
modeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});

/* ============================================================
   INIT (au lancement)
============================================================ */
buildHeader();
displayPets();