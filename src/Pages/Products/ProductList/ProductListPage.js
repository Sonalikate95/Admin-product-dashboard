import React from "react";
import ProductList from "./ProductList";


export default function ProductListPage({ products }) {
  return (
    <div>
      <h2>Product List</h2>
      <ProductList products={products} />
    </div>
  );
}
