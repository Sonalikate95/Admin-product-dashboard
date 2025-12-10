import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../AddProduct1/ProductForm";


export default function ProductFormPage({ saveProduct }) {
  const navigate = useNavigate();

  const handleSave = (product) => {
    saveProduct(product);  // <-- must exist
    navigate("/product-list");
  };

  return <ProductForm saveProduct={handleSave} />;
}
