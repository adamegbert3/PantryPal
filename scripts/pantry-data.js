export async function getPantryItems() {
  const savedItems = getSavedPantryItems();

  if (savedItems !== null) {
    return savedItems;
  }

  const response = await fetch("./data/pantry_items.json");

  if (!response.ok) {
    throw new Error("The pantry can't load.");
  }

  const items = await response.json();
  savePantryItems(items);
  return items;
}

const PANTRY_STORAGE_KEY = "pantryItems";

export function getSavedPantryItems() {
  const savedItems = localStorage.getItem(PANTRY_STORAGE_KEY);

  if (savedItems) {
    return JSON.parse(savedItems);
  }

  return null;
}

export function savePantryItems(items) {
  localStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(items));
}