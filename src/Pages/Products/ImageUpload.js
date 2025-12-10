import React from "react";
import { Box, Typography } from "@mui/material";

export default function ImageUpload({ images, setImages }) {
  const handleFiles = (files) => {
    const imageFiles = Array.from(files).map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...imageFiles]);
  };

  return (
    <Box
      sx={{
        border: "2px dashed #777",
        height: 200,
        borderRadius: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
      }}
      onClick={() => document.getElementById("upload").click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFiles(e.dataTransfer.files);
      }}
    >
      <Typography>{images.length ? "Add More Images" : "Drag & Drop Images"}</Typography>

      <input
        type="file"
        id="upload"
        multiple
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </Box>
  );
}
