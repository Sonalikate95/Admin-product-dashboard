import React, { useState, useRef } from "react";
import "../Gallary/Gallary.css"

const ProductGallery = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => e.preventDefault();

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="gallery-container">
      {/* Upload Area */}
      <div
        className="upload-area"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current.click()}
      >
        <p>Drag & Drop images here or click to upload</p>
        <input
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          onChange={(e) => handleFiles(e.target.files)}
          style={{ display: "none" }}
        />
      </div>

      {/* Slider */}
      <div className="slider">
        {images.length > 0 ? (
          <>
            <button onClick={prevImage} className="nav-btn">◀</button>
            <img src={images[currentIndex]} alt="Product" className="slider-img" />
            <button onClick={nextImage} className="nav-btn">▶</button>
          </>
        ) : (
          <p>No images uploaded</p>
        )}
      </div>
    </div>
  );
};

export default ProductGallery;
