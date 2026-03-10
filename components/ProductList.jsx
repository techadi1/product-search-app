import React from "react";

function ProductList({ products }) {

  if (products.length === 0) {
    return <p className="no-product">No products found</p>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <span className="category">{product.category}</span>
          <p className="price">₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;