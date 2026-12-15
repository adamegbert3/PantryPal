import { getPantryItems, savePantryItems } from "./pantry-data.js";

const urlParams = new URLSearchParams(window.location.search);
const itemId = urlParams.get("id");
const form = document.querySelector("#add_item_form");

async function findExistingItem() {
  if (!itemId) {
    return null;
  }

  const items = await getPantryItems();

  const existingItem = items.find(
    (item) => item.id === Number(itemId)
  );

  return existingItem;
}

async function fillFormForEditing() {
  const existingItem = await findExistingItem();

  if (itemId && !existingItem) {
    form.innerHTML = `
      <p>Sorry, that pantry item could not be found.</p>
      <a href="pantry.html">Return to pantry</a>
    `;
  }
  else if (existingItem) {
    document.querySelector("#itemName").value = existingItem.name;
    document.querySelector("#category").value = existingItem.category;
    document.querySelector("#location").value = existingItem.location;
    document.querySelector("#minQuantity").value =
      existingItem.minQuantity;
    document.querySelector("#quantityOnHand").value =
      existingItem.quantity;
    document.querySelector("#expiration_date").value =
      existingItem.expirationDate;
  }
}

fillFormForEditing();

const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

//   const items = await getPantryItems();

//   const existingItem = items.find(
//     (item) => item.id === Number(itemId)
//   );

//   console.log(existingItem);
//   if (existingItem) {
//   document.querySelector("#itemName").value = existingItem.name;
//   document.querySelector("#category").value = existingItem.category;
//   document.querySelector("#location").value = existingItem.location;
//   document.querySelector("#minQuantity").value = existingItem.minQuantity;
//   document.querySelector("#quantityOnHand").value = existingItem.quantity;
//   document.querySelector("#expiration_date").value =
//     existingItem.expirationDate;
// }
//   return existingItem;
// }

// findExistingItem();

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const items = await getPantryItems();
const existingItem = await findExistingItem();

let idToSave;

if (existingItem) {
  idToSave = existingItem.id;
} else {
  idToSave = Date.now();
}

const newItem = {
  id: idToSave,
  name: document.querySelector("#itemName").value,
  category: document.querySelector("#category").value,
  location: document.querySelector("#location").value,
  minQuantity: Number(document.querySelector("#minQuantity").value),
  quantity: Number(document.querySelector("#quantityOnHand").value),
  expirationDate: document.querySelector("#expiration_date").value,
};

  if (existingItem) {
  const itemIndex = items.findIndex(
    (item) => item.id === existingItem.id
  );

  items[itemIndex] = newItem;
} else {
  items.push(newItem);
}
  savePantryItems(items);

  window.location.href = "pantry.html?saved=true";
});