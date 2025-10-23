import React from "react";

function SearchBar({ sortBy, setSortBy, filterBy, setFilterBy }) {
  return (
    <div className="search-bar">
      <div>
        <strong>Sort by:</strong>
        <label>
          <input
            type="radio"
            name="sort"
            value="Alphabetically"
            checked={sortBy === "Alphabetically"}
            onChange={(e) => setSortBy(e.target.value)}
          />
          Alphabetically
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="Price"
            checked={sortBy === "Price"}
            onChange={(e) => setSortBy(e.target.value)}
          />
          Price
        </label>
      </div>

      <div>
        <strong>Filter:</strong>
        <select
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Tech">Tech</option>
          <option value="Finance">Finance</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Energy">Energy</option>
        </select>
      </div>
    </div>
  );
}

export default SearchBar;
