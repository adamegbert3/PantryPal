import { getPantryItems, savePantryItems } from "./pantry-data.js";

const pantryList = document.querySelector("#pantry-list");

const deleteDialog = document.querySelector("#delete-dialog");
const deleteMessage = document.querySelector("#delete-message");
const confirmDeleteButton = document.querySelector("#confirm-delete");

let itemToDelete = null;

getPantryItems()
  .then((items) => {
    // add empty text if nothing there
    if (items.length === 0) {
  pantryList.innerHTML = "<p>Your pantry is hungry.</p>";
  return;
}
for (const item of items) {
const article = document.createElement("article");
article.classList.add("pantry-item");
const name = document.createElement("h3");
name.textContent = item.name;
article.append(name);
const quantity = document.createElement("p");
quantity.textContent = `Quantity: ${item.quantity}`;
article.append(quantity);
const location = document.createElement("p");
location.textContent = `Location: ${item.location}`;
article.append(location);

pantryList.append(article);

const editLink = document.createElement("a");
editLink.textContent = "Edit";
editLink.href = `item.html?id=${item.id}`;
article.append(editLink);

const shopCartLink = document.createElement("a");
shopCartLink.textContent = "Add to shopping list";
shopCartLink.href = `shopping.html?item=${item.id}`;
article.append(shopCartLink);

const removeButton = document.createElement("button");
removeButton.textContent = "Delete";
removeButton.className = "delete-button";
removeButton.dataset.id = item.id;
article.append(removeButton);
}
  })
  .catch((error) => {
    pantryList.textContent = "Sorry, the pantry isn't loading.";
    console.error(error);
  });



pantryList.addEventListener("click", async (event) => {
  if (!event.target.matches(".delete-button")) {
    return;
  }

  const itemId = Number(event.target.dataset.id);
  const items = await getPantryItems();

  const selectedItem = items.find((item) => item.id === itemId);

itemToDelete = {
  item: selectedItem,
  article: event.target.closest(".pantry-item"),
};

  deleteMessage.textContent = `Delete ${selectedItem.name}?`;
  deleteDialog.showModal();

  // const remainingItems = items.filter((item) => item.id !== itemId);

  // savePantryItems(remainingItems);

  // event.target.closest(".pantry-item").remove();
});

confirmDeleteButton.addEventListener("click", async (event) => {
  event.preventDefault();

  if (!itemToDelete) {
    return;
  }

  const items = await getPantryItems();

  const remainingItems = items.filter(
    (item) => item.id !== itemToDelete.item.id
  );

  savePantryItems(remainingItems);
  itemToDelete.article.remove();

  if (remainingItems.length === 0) {
  pantryList.innerHTML = "<p>Your pantry is hungry.</p>";
}

  deleteDialog.close();
  itemToDelete = null;
});

const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

const statusMessage = document.querySelector("#status-message");
if (window.location.search.includes("saved=true")) {
  statusMessage.textContent = "An item was added to your pantry";
}