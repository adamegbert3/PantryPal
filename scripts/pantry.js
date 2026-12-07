import { getPantryItems } from "./pantry-data.js";

getPantryItems()
  .then((items) => {
    const pantryList = document.querySelector("#pantry-list");

    getPantryItems()
    .then((items) => {
        pantryList.innerHTML = items
        .map(
            (item) => `
            <article class="pantry-item">
                <h3>${item.name}</h3>
                <p>Quantity: ${item.quantity}</p>
                <p>Location: ${item.location}</p>
            </article>
            `
        )
        .join("");
    })
    .catch((error) => {
  pantryList.textContent =
    "Sorry, the pantry aren't loading.";
  console.error(error);
});
  })