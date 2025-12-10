import React, { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Grid,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import StepIndicator from "../StepIndicator";
import ImageUploader from "../ImageUpload";
import PriceRow from "../PriceRow";

import { productNames, subtitles } from "../Data/ProductData";
import { useNavigate } from "react-router-dom";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import ProductGallery from "../ProductList/Gallary/Gallary";

export default function AddProduct1({ saveProduct }) {
  const [step, setStep] = useState(0);
  const [images, setImages] = useState([]);
  const [priceRows, setPriceRows] = useState([
    { quantity: "", month: "", price: "" },
  ]);
  const navigate = useNavigate();

  const updateRow = (i, key, value) => {
    const rows = [...priceRows];
    rows[i][key] = value;
    setPriceRows(rows);
  };

  const addRow = () =>
    setPriceRows([...priceRows, { quantity: "", month: "", price: "" }]);
  const removeRow = (i) =>
    setPriceRows(priceRows.filter((_, idx) => idx !== i));

  const schema = Yup.object({
    name: Yup.string().required(),
    subtitle: Yup.string().required(),
    description: Yup.string().required(),
  });

  const [overview, setOverview] = useState("");


  const [primaryBenefits, setPrimaryBenefits] = useState([
    "Protein Powder",
    "Eco-friendly materials",
    "Cost-effective",
  ]);

  const [extraBenefits, setExtraBenefits] = useState([""]);

  const [secondaryBenefits, setSecondaryBenefits] = useState([
    { emoji: "⭐", text: "" },
  ]);
  const [imageRows, setImageRows] = useState([{ text: "", file: null }]);

  const handlePrimaryBenefitChange = (i, value) => {
    const list = [...primaryBenefits];
    list[i] = value;
    setPrimaryBenefits(list);
  };

  const handleSecondaryBenefitChange = (i, field, value) => {
    const list = [...secondaryBenefits];
    list[i][field] = value;
    setSecondaryBenefits(list);
  };

  const handleImageRowChange = (index, field, value) => {
    const updated = [...imageRows];
    updated[index][field] = value;
    setImageRows(updated);
  };

  const deleteRow = (setter, index) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = (product) => {
    saveProduct(product);
    navigate("/products/product-list");
  };

  return (
    <>
     
      <Box sx={{ pb: { xs: 2, sm: 3 }, px: { xs: 1, sm: 2, md: 4 } }}>
        <StepIndicator step={step} />
      </Box>

      <Formik
        initialValues={{
          name: "",
          subtitle: "",
          description: "",
          benefits: "",
          properties: "",
          faq: "",
          overview: "",
        }}
        validationSchema={schema}
        onSubmit={(values) => handleSave({ ...values, images, priceRows })}
      >
        {({ values, handleChange }) => (
          <Form>
            <Box
              p={{ xs: 2, sm: 3, md: 4 }}
              boxShadow={3}
              borderRadius={3}
              sx={{ maxWidth: 800, mx: "auto", mb: 4 }}
            >
              {step === 0 && (
                <>
                  <Typography
                    variant="h6"
                    sx={{ textAlign: "left", mb: 2, fontWeight: 500 }}
                  >
                    General Information
                  </Typography>

          
                  <TextField
                    fullWidth
                    select
                    label="Product Name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    margin="normal"
                  >
                    {productNames.map((p) => (
                      <MenuItem key={p.id} value={p.name}>
                        {p.name}
                      </MenuItem>
                    ))}
                  </TextField>

               
                  <TextField
                    fullWidth
                    select
                    label="Subtitle"
                    name="subtitle"
                    value={values.subtitle}
                    onChange={handleChange}
                    margin="normal"
                  >
                    {subtitles.map((s) => (
                      <MenuItem key={s.id} value={s.subtitle}>
                        {s.subtitle}
                      </MenuItem>
                    ))}
                  </TextField>


                  <Typography mt={3}>Quantity, Month, Price</Typography>
                  {priceRows.map((row, i) => (
                    <PriceRow
                      key={i}
                      row={row}
                      index={i}
                      updateRow={updateRow}
                      removeRow={removeRow}
                    />
                  ))}

                  <Button variant="outlined" sx={{ mt: 2 }} onClick={addRow}>
                    + Add More
                  </Button>

               
                  <TextField
                    fullWidth
                    label="Description"
                    name="description"
                    rows={3}
                    multiline
                    margin="normal"
                    onChange={handleChange}
                  />
                  <Typography mt={2}>Upload Images</Typography>
                  <ProductGallery />
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 3 }}
                    onClick={() => setStep(1)}
                  >
                    Next
                  </Button>
                </>
              )}

              {/* Steps 2-5: Benefits, Properties, FAQ, Overview */}
              {[1, 2, 3, 4].includes(step) && (
                <>
                  <Typography
                    variant="h6"
                    sx={{ textAlign: "left", mb: 2, fontWeight: 500 }}
                  >
                    Primary Benefits
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    {primaryBenefits.map((item, i) => (
                      <Box
                        key={i}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <TextField
                          fullWidth
                          value={item}
                          onChange={(e) =>
                            handlePrimaryBenefitChange(
                              i,
                              e.target.value,
                              primaryBenefits
                            )
                          }
                          placeholder="Enter primary benefit"
                          size="small"
                        />

                        <Button
                          color="error"
                          onClick={() => deleteRow(setPrimaryBenefits, i)}
                        >
                          ✖
                        </Button>
                      </Box>
                    ))}
                  </Box>
                  <TextField
                    fullWidth
                    label="Enter here"
                    name="name"
                    onChange={handleChange}
                    margin="normal"
                  />

                  <p
                    className="add-text"
                    style={{ cursor: "pointer", color: "#1976d2" }}
                    onClick={() =>
                      addRow(setSecondaryBenefits, { emoji: "⭐", text: "" })
                    }
                  >
                    + Add Secondary Benefit
                  </p>

                  <Typography
                    variant="h6"
                    sx={{ textAlign: "left", mb: 2, fontWeight: 500 }}
                  >
                    Secondary Benefits
                  </Typography>

                  {secondaryBenefits.map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <TextField
                        value={item.emoji}
                        sx={{ width: 80 }}
                        size="small"
                      />

                      <TextField
                        fullWidth
                        value={item.text}
                        placeholder="Enter secondary benefit"
                        onChange={(e) =>
                          handleSecondaryBenefitChange(
                            i,
                            e.target.value,
                            secondaryBenefits
                          )
                        }
                        size="small"
                      />

                      <Button
                        color="error"
                        onClick={() => deleteRow(setSecondaryBenefits, i)}
                      >
                        ✖
                      </Button>
                    </Box>
                  ))}
                  {secondaryBenefits.map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <Grid item xs={2} sm={1.5}>
                        <IconButton
                          color="primary"
                          component="label"
                          sx={{
                            border: "1px solid #ccc",
                            borderRadius: "6px",
                            width: "48px",
                            height: "48px",
                          }}
                        >
                          <UploadFileIcon />
                          <input type="file" hidden />
                        </IconButton>
                      </Grid>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                      <TextField
                        fullWidth
                        value={item.text}
                        placeholder="Enter secondary benefit"
                        onChange={(e) =>
                          handleSecondaryBenefitChange(
                            i,
                            e.target.value,
                            secondaryBenefits
                          )
                        }
                        size="small"
                      />
                      <Button
                        color="error"
                        onClick={() => deleteRow(setSecondaryBenefits, i)}
                      >
                        ✖
                      </Button>
                    </Box>
                  ))}

                  {/* <TextField
                    fullWidth
                    name={
                      step === 1
                        ? "benefits"
                        : step === 2
                        ? "properties"
                        : step === 3
                        ? "faq"
                        : "overview"
                    }
                    label={
                      step === 1
                        ? "Benefits"
                        : step === 2
                        ? "Properties"
                        : step === 3
                        ? "FAQ"
                        : "Overview"
                    }
                    rows={4}
                    multiline
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                  /> */}

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setStep(step - 1)}
                      >
                        Back
                      </Button>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Button
                        fullWidth
                        variant="contained"
                        type={step === 4 ? "submit" : "button"}
                        onClick={step < 4 ? () => setStep(step + 1) : undefined}
                      >
                        {step === 4 ? "Save Product" : "Next"}
                      </Button>
                    </Grid>
                  </Grid>
                </>
              )}
            </Box>
          </Form>
        )}
      </Formik>
    </>
  );
}
