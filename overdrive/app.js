// =========================
// 1. Configuration des cartes
// =========================

// Tu remplaces ces exemples par tes vraies cartes (images .png, etc.)
const cards = [
  {
    name: "Soldat Fer",
    rarity: "Fer",
    chance: 50,
    value: 50,
    description: "Une carte de base, peu rare.",
    image: "https://animotaku.fr/wp-content/uploads/2025/09/anime-kaiju-no-8-saison-2-nouveau-trailer.jpg"
  },
  {
    name: "Guerrier Bronze",
    rarity: "Bronze",
    chance: 30,
    value: 120,
    description: "Un combattant un peu plus solide.",
    image: "https://as1.ftcdn.net/v2/jpg/06/50/74/10/1000_F_650741072_CtkwFE23oqKtZ7LZI55LIbS8LGiI06n4.jpg"
  },
  {
    name: "Mage Argent",
    rarity: "Argent",
    chance: 15,
    value: 300,
    description: "Un mage puissant aux sorts brillants.",
    image: "https://pbs.twimg.com/media/ElFtzJuVkAE_mgf.jpg"
  },
  {
    name: "Dragon Or",
    rarity: "Or",
    chance: 8,
    value: 800,
    description: "Un dragon légendaire, très recherché.",
    image: "https://i.pinimg.com/originals/d8/df/2e/d8df2e7b4c214bc147688547730dd48f.jpg"
  },
  {
    name: "oracle",
    rarity: "Elite",
    chance: 5,
    value: 1500,
    description: "Un héros d’élite, extrêmement rare.",
    image: "https://i.pinimg.com/736x/67/53/0a/67530a16a8df96f1209da8544117ff98.jpg"
  },
  {
    name: "meruem",
    rarity: "Ultra",
    chance: 2,
    value: 10000,
    description: "...",
    image: "https://static1.cbrimages.com/wordpress/wp-content/uploads/2019/12/Meruem-Specialist-Featured.jpg"
  }
];

// Inventaire du joueur
const inventory = [];
let money = 0;

// =========================
// 2. Utilitaires
// =========================

function updateMoney() {
  document.getElementById("moneyValue").textContent = money;
}

function pickRandomCard() {
  const total = cards.reduce((sum, c) => sum + c.chance, 0);
  let r = Math.random() * total;
  for (const c of cards) {
    if (r < c.chance) return c;
    r -= c.chance;
  }
  return cards[cards.length - 1];
}

function createInventoryCardElement(card) {
  const div = document.createElement("div");
  div.className = "inv-card";
  div.draggable = true;
  div.dataset.name = card.name;

  if (card.image) {
    const img = document.createElement("img");
    img.src = card.image;
    img.alt = card.name;
    div.appendChild(img);
  } else {
    div.textContent = card.name;
  }

  div.addEventListener("dragstart", onDragStart);
  div.addEventListener("dragover", onDragOver);
  div.addEventListener("drop", onDrop);

  div.addEventListener("click", () => openCardModal(card));

  return div;
}

// =========================
// 3. Animation de la carte
// =========================

function showSpinResult(card) {
  const container = document.getElementById("spinResult");
  container.innerHTML = "";

  const cardDiv = document.createElement("div");
  cardDiv.className = "card-display";

  const img = document.createElement("img");
  img.src = card.image;
  img.alt = card.name;

  const info = document.createElement("div");
  info.className = "card-display-info";

  const nameEl = document.createElement("div");
  nameEl.className = "card-display-name";
  nameEl.textContent = card.name;

  const rarityEl = document.createElement("div");
  rarityEl.className = "card-display-rarity rarity-" + card.rarity;
  rarityEl.textContent = card.rarity;

  info.appendChild(nameEl);
  info.appendChild(rarityEl);

  cardDiv.appendChild(img);
  cardDiv.appendChild(info);
  container.appendChild(cardDiv);

  // Effet de carte qui s’envole pour les raretés élevées
  if (["Or", "Elite", "Ultra"].includes(card.rarity)) {
    const fly = cardDiv.cloneNode(true);
    fly.classList.add("card-fly");
    container.appendChild(fly);
    setTimeout(() => fly.remove(), 900);
  }
}

// =========================
// 4. Inventaire
// =========================

function addToInventory(card) {
  inventory.push(card);
  renderInventory();
}

function renderInventory() {
  const inv = document.getElementById("inventory");
  inv.innerHTML = "";
  inventory.forEach(card => {
    inv.appendChild(createInventoryCardElement(card));
  });
}

// Drag & drop simple (swap de positions)

let dragSrc = null;

function onDragStart(e) {
  dragSrc = e.currentTarget;
  e.dataTransfer.effectAllowed = "move";
}

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}

function onDrop(e) {
  e.preventDefault();
  const target = e.currentTarget;
  if (!dragSrc || dragSrc === target) return;

  const parent = target.parentNode;
  const children = Array.from(parent.children);
  const srcIndex = children.indexOf(dragSrc);
  const tgtIndex = children.indexOf(target);

  const tmp = inventory[srcIndex];
  inventory[srcIndex] = inventory[tgtIndex];
  inventory[tgtIndex] = tmp;

  renderInventory();
}

// =========================
// 5. Modal carte + vente
// =========================

function openCardModal(card) {
  document.getElementById("modalImage").src = card.image;
  document.getElementById("modalName").textContent = card.name;
  document.getElementById("modalRarity").textContent = "Rareté : " + card.rarity;
  document.getElementById("modalDescription").textContent = "Description : " + card.description;
  document.getElementById("modalValue").textContent = "Valeur : " + card.value + "💰";
  document.getElementById("modalChance").textContent = "Chance : " + card.chance;

  document.getElementById("sellBtn").onclick = () => sellCard(card);

  document.getElementById("cardModal").classList.remove("hidden");
}

document.getElementById("closeModal").onclick = () => {
  document.getElementById("cardModal").classList.add("hidden");
};

function sellCard(card) {
  money += card.value;
  updateMoney();

  const index = inventory.indexOf(card);
  if (index !== -1) inventory.splice(index, 1);

  renderInventory();
  document.getElementById("cardModal").classList.add("hidden");
}

// =========================
// 6. Spin button
// =========================

document.getElementById("spinBtn").addEventListener("click", () => {
  const card = pickRandomCard();
  showSpinResult(card);
  addToInventory(card);
});

// Init
updateMoney();
renderInventory();