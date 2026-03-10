import React from "react";

function CategoryFilter({ setCategory }) {
  return (
    <div className="buttons">
      <button onClick={() => setCategory("All")}>All</button>
      <button onClick={() => setCategory("Electronics")}>Electronics</button>
      <button onClick={() => setCategory("Clothing")}>Clothing</button>
      <button onClick={() => setCategory("Home")}>Home</button>
    </div>
  );
}

export default CategoryFilter;