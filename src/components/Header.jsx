import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getSavedRecipes } from "../utils/storage";
import "../styles/header.css";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Add this line
  const savedCount = getSavedRecipes().length;

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <header className="header">
      <h1 className="logo">🍽 Party Menu</h1>

      <div className="header-right">
        <span className="welcome">
          Welcome, {user?.name}
        </span>

        <button
          className="saved-btn"
          onClick={() => navigate("/saved-recipes")}
        >
          ❤️ Saved Recipes ({savedCount})
        </button>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;