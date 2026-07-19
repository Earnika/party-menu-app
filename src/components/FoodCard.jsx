import { useNavigate } from "react-router-dom";
import "../styles/foodCard.css";

function FoodCard({ item }) {
  const navigate = useNavigate();

  return (
    <div
      className="food-card"
      onClick={() => navigate(`/menu/${item.id}`)}
    >
      <img src={item.image} alt={item.name} />

      <div className="food-info">
        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <span className={item.isVeg ? "veg" : "nonveg"}>
          {item.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
        </span>
      </div>
    </div>
  );
}

export default FoodCard;