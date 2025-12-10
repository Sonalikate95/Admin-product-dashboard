import React, { useState } from "react";

export default function ImageSlider({ images }) {
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  return (
    <div style={{ textAlign: "center" }}>
      <img
        src={images[index]}
        alt="product"
        style={{ width: "100%", maxHeight: 200, objectFit: "contain" }}
      />

      <div style={{ marginTop: 5 }}>
        <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
          Prev
        </button>

        <button
          disabled={index === images.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
