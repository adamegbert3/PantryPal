import { getPantryItems } from "./pantry-data.js";

const totalItemsElement = document.querySelector("#total-items");
const needsAttentionElement = document.querySelector("#needs-attention");
const shoppingItemsElement = document.querySelector("#shopping-items");

const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

async function updateStats() {
  const pantryItems = await getPantryItems();

  totalItemsElement.textContent = pantryItems.length;

  const needsAttention = pantryItems.filter(
    (item) => item.quantity <= item.minQuantity
  );

  needsAttentionElement.textContent = needsAttention.length;

  const shoppingItems =
    JSON.parse(localStorage.getItem("shoppingData")) || [];

  shoppingItemsElement.textContent = shoppingItems.length;
}

updateStats();