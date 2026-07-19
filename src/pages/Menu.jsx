import { useState } from "react";
import Header from "../components/Header";
import FoodCard from "../components/FoodCard";
import FilterBar from "../components/FilterBar";
import { filterMenuItems } from "../utils/menuUtils";
import "../styles/menu.css";

function Menu() {
  const [category, setCategory] = useState("all");
  const [diet, setDiet] = useState("all");
  const [search, setSearch] = useState("");

  const filteredItems = filterMenuItems({
    category,
    diet,
    name: search,
  });

  return (
    <>
      <Header />

      <div className="menu-container">
        <FilterBar
          category={category}
          setCategory={setCategory}
          diet={diet}
          setDiet={setDiet}
          search={search}
          setSearch={setSearch}
        />

        <h2>{filteredItems.length} Items Found</h2>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Menu;