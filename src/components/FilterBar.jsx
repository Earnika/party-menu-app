import "../styles/filterBar.css";

function FilterBar({
  category,
  setCategory,
  diet,
  setDiet,
  search,
  setSearch,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="starter">Starter</option>
          <option value="main">Main</option>
          <option value="sides">Sides</option>
          <option value="desert">Desert</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Diet</label>

        <select
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
        >
          <option value="all">All</option>
          <option value="veg">Veg</option>
          <option value="nonveg">Non-Veg</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Search</label>

        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}

export default FilterBar;