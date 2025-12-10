import React, { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Grid,
  Box,
  Typography
} from "@mui/material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

import StepIndicator from "../StepIndicator";
import ImageUploader from "../ImageUpload";
import PriceRow from "../PriceRow";

import { productNames, subtitles } from "../Data/ProductData";
import { useNavigate } from "react-router-dom";

export default function ProductForm({ saveProduct }) {
  const [step, setStep] = useState(0);
  const [images, setImages] = useState([]);

  const [priceRows, setPriceRows] = useState([
    { quantity: "", month: "", price: "" }
  ]);

  const updateRow = (i, key, value) => {
    const rows = [...priceRows];
    rows[i][key] = value;
    setPriceRows(rows);
  };

  const addRow = () => {
    setPriceRows([...priceRows, { quantity: "", month: "", price: "" }]);
  };

  const removeRow = (i) => {
    setPriceRows(priceRows.filter((_, idx) => idx !== i));
  };

  const schema = Yup.object({
    name: Yup.string().required(),
    subtitle: Yup.string().required(),
    description: Yup.string().required()
  });

   const navigate = useNavigate();

  const handleSave = (product) => {
    saveProduct(product);
    navigate("/product-list"); 
  };

  return (
    <Formik
      initialValues={{
        name: "",
        subtitle: "",
        description: "",
        benefits: "",
        properties: "",
        faq: "",
        overview: ""
      }}
      validationSchema={schema}
      onSubmit={(values) => {
    handleSave({ ...values, images, priceRows });
  }}
    >
      {({ values, handleChange }) => (
        <Form>
          <Box p={3} boxShadow={3} borderRadius={4}>
            <StepIndicator step={step} />

            {/* STEP 1: GENERAL */}
            {step === 0 && (
              <>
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
                <ImageUploader images={images} setImages={setImages} />

                <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={() => setStep(1)}>
                  Next
                </Button>
              </>
            )}

            {/* STEP 2 (Benefits) */}
            {step === 1 && (
              <>
                <TextField
                  fullWidth
                  name="benefits"
                  label="Benefits"
                  rows={4}
                  multiline
                  onChange={handleChange}
                />

                <Grid container spacing={2} mt={2}>
                  <Grid item xs={6}>
                    <Button fullWidth variant="outlined" onClick={() => setStep(0)}>
                      Back
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button fullWidth variant="contained" onClick={() => setStep(2)}>
                      Next
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}

            {/* STEP 3: Properties */}
            {step === 2 && (
              <>
                <TextField
                  fullWidth
                  name="properties"
                  label="Properties"
                  rows={4}
                  multiline
                  onChange={handleChange}
                />

                <Grid container spacing={2} mt={2}>
                  <Grid item xs={6}>
                    <Button fullWidth variant="outlined" onClick={() => setStep(1)}>
                      Back
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button fullWidth variant="contained" onClick={() => setStep(3)}>
                      Next
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}

            {/* STEP 4: FAQ */}
            {step === 3 && (
              <>
                <TextField
                  fullWidth
                  name="faq"
                  label="FAQ"
                  rows={4}
                  multiline
                  onChange={handleChange}
                />

                <Grid container spacing={2} mt={2}>
                  <Grid item xs={6}>
                    <Button fullWidth variant="outlined" onClick={() => setStep(2)}>
                      Back
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button fullWidth variant="contained" onClick={() => setStep(4)}>
                      Next
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}

            {/* STEP 5: Overview + Submit */}
            {step === 4 && (
              <>
                <TextField
                  fullWidth
                  name="overview"
                  label="Overview"
                  rows={4}
                  multiline
                  onChange={handleChange}
                />

                <Grid container spacing={2} mt={2}>
                  <Grid item xs={6}>
                    <Button fullWidth variant="outlined" onClick={() => setStep(3)}>
                      Back
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button fullWidth variant="contained" type="submit">
                      Save Product
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}

          </Box>
        </Form>
      )}
    </Formik>
  );
}
