const STORAGE_KEY = "party_menu_saved_recipes";

export const getSavedRecipes = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveRecipe = (id) => {
  const saved = getSavedRecipes();

  if (!saved.includes(id)) {
    saved.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
};

export const removeRecipe = (id) => {
  const saved = getSavedRecipes().filter((recipeId) => recipeId !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
};

export const isRecipeSaved = (id) => {
  return getSavedRecipes().includes(id);
};