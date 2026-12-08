import { getPantryItems, savePantryItems } from "./pantry-data.js";

const form = document.querySelector("#add_item_form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const items = await getPantryItems();

  const newItem = {
    id: Date.now(),
    name: document.querySelector("#itemName").value,
    category: document.querySelector("#category").value,
    location: document.querySelector("#location").value,
    minQuantity: Number(document.querySelector("#minQuantity").value),
    quantity: Number(document.querySelector("#quantityOnHand").value),
    expirationDate: document.querySelector("#expiration_date").value,
  };

  items.push(newItem);
  savePantryItems(items);

  window.location.href = "pantry.html";
});