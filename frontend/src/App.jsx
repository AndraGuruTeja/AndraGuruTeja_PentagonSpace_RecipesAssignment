import React, { useState, useEffect } from "react";
import { fetchRecipes, searchRecipes } from "./components/api";
import RecipeTable from "./components/RecipeTable";
import RecipeDrawer from "./components/RecipeDrawer";
import Pagination from "./components/Pagination";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({ page: 1, limit: 15 });
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      if (Object.keys(filters).length === 0) {
        const data = await fetchRecipes(pagination.page, pagination.limit);
        setRecipes(data.content || data.data || []);
        setTotalRecipes(data.totalElements || data.total || 0);
      } else {
        const data = await searchRecipes(filters, pagination.page, pagination.limit);
        setRecipes(data.content || data.data || []);
        setTotalRecipes(data.totalElements || data.total || 0);
      }
    } catch (e) {
      setError(e.message || "Failed to load data");
      setRecipes([]);
      setTotalRecipes(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters, pagination]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Recipe List</h1>
      {error && <div style={{ color: "red" }}>Error: {error}</div>}
      <RecipeTable
        data={recipes}
        filters={filters}
        onFilterChange={setFilters}
        onRowClick={setSelectedRecipe}
      />
      {loading && <div>Loading...</div>}
      <Pagination
        page={pagination.page}
        limit={pagination.limit}
        total={totalRecipes}
        onChange={setPagination}
      />
      <RecipeDrawer
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default App;
