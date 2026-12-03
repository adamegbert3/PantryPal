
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

