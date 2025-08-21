import React, { useState, useEffect } from "react";

function RecipeTable({ data, filters, onFilterChange, onRowClick }) {
  const [localFilters, setLocalFilters] = useState(filters || {});

  useEffect(() => {
    setLocalFilters(filters || {});
  }, [filters]);

  const handleFilterChange = (field, value) => {
    setLocalFilters(prev => ({ ...prev, [field]: value }));
    onFilterChange({ ...localFilters, [field]: value });
  };

  const truncate = (str, n = 30) =>
    str && str.length > n ? str.slice(0, n) + "…" : str;

  return (
    <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>
            Title<br />
            <input
              type="text"
              value={localFilters.title || ""}
              onChange={e => handleFilterChange("title", e.target.value)}
              placeholder="Filter Title"
            />
          </th>
          <th>
            Cuisine<br />
            <input
              type="text"
              value={localFilters.cuisine || ""}
              onChange={e => handleFilterChange("cuisine", e.target.value)}
              placeholder="Filter Cuisine"
            />
          </th>
          <th>
            Rating<br />
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={localFilters.rating || ""}
              onChange={e => handleFilterChange("rating", e.target.value)}
              placeholder="Min Rating"
            />
          </th>
          <th>
            Total Time<br />
            <input
              type="number"
              value={localFilters.totalTime || ""}
              onChange={e => handleFilterChange("totalTime", e.target.value)}
              placeholder="Max Total Time"
            />
          </th>
          <th>
            Serves<br />
            <input
              type="text"
              value={localFilters.serves || ""}
              onChange={e => handleFilterChange("serves", e.target.value)}
              placeholder="Filter Serves"
            />
          </th>
        </tr>
      </thead>
      <tbody>
        {data.length === 0 && (
          <tr>
            <td colSpan="5" style={{ textAlign: 'center' }}>No recipes found.</td>
          </tr>
        )}
        {data.map(recipe => (
          <tr key={recipe.id} onClick={() => onRowClick(recipe)} style={{ cursor: "pointer" }}>
            <td title={recipe.title}>{truncate(recipe.title)}</td>
            <td>{recipe.cuisine}</td>
            <td>{recipe.rating != null ? recipe.rating.toFixed(1) : "-"}</td>
            <td>{recipe.totalTime != null ? `${recipe.totalTime} mins` : "-"}</td>
            <td>{recipe.serves || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecipeTable;
