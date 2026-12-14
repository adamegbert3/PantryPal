import { getPantryItems } from "./pantry-data.js";
const urlParams = new URLSearchParams(window.location.search);
const itemId = urlParams.get("item");

async function findPantryItem() {
    if (!itemId) {
        return;
    }

    const pantryItems = await getPantryItems();
    const pantryItem = pantryItems.find(
        item => item.id === Number(itemId)
    );

    console.log(pantryItem);

    if (!pantryItem) {
    return;
}

const alreadyOnList = shoppingData.some(
    item => item.name === pantryItem.name
);

if (alreadyOnList) {
    return;
}

shoppingData.push({
    name: pantryItem.name,
    checked: false
});

saveShoppingData();
displayItems();
}

const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

const progressBar = document.querySelector("#shopping-progress");
const progressText = document.querySelector("#progress-text");

function updateProgress() {
    let currentItems = document.querySelectorAll(".shopping-item");
    let completedItems = 0;

    for (let item of currentItems) {
    if (item.checked) {
        completedItems++;
    }
}

    let percentComplete = 0;

    if (currentItems.length > 0) {
        percentComplete = completedItems / currentItems.length * 100;
    }

    progressBar.value = percentComplete;
    progressText.textContent = percentComplete + "% complete";
}

function saveShoppingData() {
    localStorage.setItem("shoppingData", JSON.stringify(shoppingData));
}

let shoppingData = [
    {
        name: "Milk",
        checked: false
    },
    {
        name: "Bread",
        checked: false
    }
];



// console.log(shoppingList);

if (localStorage.getItem("shoppingData") === null) {
    localStorage.setItem("shoppingData", JSON.stringify(shoppingData));
}

shoppingData = JSON.parse(localStorage.getItem("shoppingData"));

const shoppingListElement = document.querySelector("#shopping-list");

function displayItems() {
    shoppingListElement.innerHTML = "";
    if (shoppingData.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "Your shopping list is empty, you must have just gone shopping!";
    shoppingListElement.appendChild(emptyMessage);
    updateProgress();
    return;
}

    for (let item of shoppingData) {
        let newItem = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "shopping-item";
        checkbox.checked = item.checked;

        checkbox.addEventListener("change", function () {
            item.checked = checkbox.checked;
            saveShoppingData();
            updateProgress();
        });

        let label = document.createElement("label");
        label.append(checkbox, " " + item.name);

        let removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            let itemIndex = shoppingData.indexOf(item);
            shoppingData.splice(itemIndex, 1);

            saveShoppingData();
            displayItems();
        });

        newItem.append(label, removeButton);
        shoppingListElement.appendChild(newItem);
    }

    updateProgress();
}
const restoreButton = document.querySelector("#restore-items");

restoreButton.addEventListener("click", function () {
    shoppingData = [
        {
            name: "Milk",
            checked: false
        },
        {
            name: "Bread",
            checked: false
        }
    ];

    saveShoppingData();
    displayItems();
});

displayItems();

updateProgress();

findPantryItem();