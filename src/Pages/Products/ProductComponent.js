import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProductList from "./ProductList/ProductList";
import AddProduct1 from "./AddProduct1/AddProduct1";
import ProductFormPage from "./ProductList/ProductFormPage";
import ProductListPage from "./ProductList/ProductListPage";
import ProductPage from "./ProductDetails";
import Products from "./ProductDetails";
import ProductDetails from "./ProductDetails";

const ProductComponent = () => {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const saveProduct = (product) => {
    const updated = [...products, product];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };
  return (
    <Routes>
      <Route
        path="/"
        element={<navigate to={"product-list"} replace={true} />}
      ></Route>
       <Route 
          path="/product-details/" 
          element={<ProductDetails products={products}  />} 
        />
      <Route
        path="product-list"
        element={<ProductList products={products} />}
      ></Route>
      <Route
        path="add-product"
        element={<AddProduct1 saveProduct={saveProduct} />}
      ></Route>
     
      <Route
        path="/product-list"
        element={<ProductListPage products={products} />}
      />
    </Routes>
  );
};

export default ProductComponent;
