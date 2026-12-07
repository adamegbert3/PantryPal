export async function getPantryItems() {
  const response = await fetch("../data/pantry_items.json");

  if (!response.ok) {
    throw new Error("The pantry can't load.");
  }

  return await response.json();
}