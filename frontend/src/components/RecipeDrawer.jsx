import React, { useState } from "react";
import "./RecipeDrawer.css";

function RecipeDrawer({ recipe, onClose }) {
  const [expanded, setExpanded] = useState(false);

  if (!recipe) return null;

  let nutrients;
  try {
    nutrients = recipe.nutrients ? JSON.parse(recipe.nutrients) : {};
  } catch {
    nutrients = {};
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>{recipe.title}</h2>
          <h4>{recipe.cuisine}</h4>
          <button onClick={onClose}>×</button>
        </div>
        <div className="drawer-content">
          <p><strong>Description:</strong> {recipe.description || "No description available."}</p>
          <p>
            <strong>Total Time:</strong> {recipe.totalTime != null ? `${recipe.totalTime} mins` : "-"} {" "}
            <button onClick={() => setExpanded(!expanded)} aria-label="Expand/Collapse Total Time">
              {expanded ? "−" : "+"}
            </button>
          </p>
          {expanded && (
            <div className="time-details">
              <p><strong>Prep Time:</strong> {recipe.prepTime != null ? `${recipe.prepTime} mins` : "-"}</p>
              <p><strong>Cook Time:</strong> {recipe.cookTime != null ? `${recipe.cookTime} mins` : "-"}</p>
            </div>
          )}
          <h3>Nutrition</h3>
          <table className="nutrition-table">
            <tbody>
              <tr><td>Calories</td><td>{nutrients.calories || "-"}</td></tr>
              <tr><td>Carbohydrate</td><td>{nutrients.carbohydrateContent || "-"}</td></tr>
              <tr><td>Cholesterol</td><td>{nutrients.cholesterolContent || "-"}</td></tr>
              <tr><td>Fiber</td><td>{nutrients.fiberContent || "-"}</td></tr>
              <tr><td>Protein</td><td>{nutrients.proteinContent || "-"}</td></tr>
              <tr><td>Saturated Fat</td><td>{nutrients.saturatedFatContent || "-"}</td></tr>
              <tr><td>Sodium</td><td>{nutrients.sodiumContent || "-"}</td></tr>
              <tr><td>Sugar</td><td>{nutrients.sugarContent || "-"}</td></tr>
              <tr><td>Fat</td><td>{nutrients.fatContent || "-"}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RecipeDrawer;
