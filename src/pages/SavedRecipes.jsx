import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import FoodCard from "../components/FoodCard";
import { menuData } from "../data/menuData";
import { getSavedRecipes } from "../utils/storage";
import "../styles/savedRecipes.css";

function SavedRecipes() {
  const navigate = useNavigate();

  const savedIds = getSavedRecipes();

  const savedRecipes = menuData.filter((item) =>
    savedIds.includes(item.id)
  );

  return (
    <>
      <Header />

      <div className="saved-container">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Menu
        </button>

        <h1>Saved Recipes</h1>

        {savedRecipes.length === 0 ? (
          <div className="empty-state">
            <h2>No Saved Recipes</h2>
            <p>Save your favourite recipes to see them here.</p>
          </div>
        ) : (
          <>
            <h3>{savedRecipes.length} Recipe(s)</h3>

            <div className="saved-grid">
              {savedRecipes.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default SavedRecipes;