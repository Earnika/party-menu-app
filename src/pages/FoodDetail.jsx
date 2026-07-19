import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getMenuItemById } from "../utils/menuUtils";
import {
  saveRecipe,
  removeRecipe,
  isRecipeSaved,
} from "../utils/storage";

function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = getMenuItemById(id);

  // If recipe doesn't exist
  if (!item) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Recipe not found</h2>
        <button onClick={() => navigate("/")}>
          ← Back to Menu
        </button>
      </div>
    );
  }

  const [saved, setSaved] = useState(isRecipeSaved(item.id));

  const handleSave = () => {
    if (saved) {
      removeRecipe(item.id);
    } else {
      saveRecipe(item.id);
    }

    setSaved(!saved);
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        ← Back to Menu
      </button>

      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "100%",
          maxHeight: "450px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h1>{item.name}</h1>

      <p>
        <strong>Category:</strong> {item.category}
      </p>

      <p>
        <strong>Type:</strong>{" "}
        {item.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
      </p>

      <button
        onClick={handleSave}
        style={{
          margin: "20px 0",
          padding: "12px 20px",
          background: saved ? "#d32f2f" : "#2e7d32",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        {saved ? "❤️ Remove Recipe" : "🤍 Save Recipe"}
      </button>

      <h2>Description</h2>

      <p>{item.fullDescription}</p>

      <h2>Ingredients</h2>

      <ul>
        {item.ingredients.map((ingredient, index) => (
          <li key={index}>
            <strong>{ingredient.name}</strong> - {ingredient.quantity}
          </li>
        ))}
      </ul>

      <h2>Servings</h2>

      <p>{item.servings}</p>
    </div>
  );
}

export default FoodDetail;