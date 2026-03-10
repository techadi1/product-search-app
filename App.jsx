import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
function App() {

  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
    { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
    { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
    { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
    { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || product.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="container">
      <h1>Product Search</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter setCategory={setCategory} />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;