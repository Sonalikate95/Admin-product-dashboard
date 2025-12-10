import { Box, Button, Grid, IconButton, TextField, Typography } from '@mui/material'
import { Form, Formik } from 'formik'
import React, { useState } from 'react'
import * as Yup from "yup";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { Navigate } from 'react-router-dom';

function Benefits({saveProduct}) {
    const [step, setStep] = useState(0);
     const [overview, setOverview] = useState("");
       const [images, setImages] = useState([]);
       const nextStep = () => setStep((prev) => prev + 1);
const prevStep = () => setStep((prev) => prev - 1);

     
  
   const [primaryBenefits, setPrimaryBenefits] = useState([
      "High durability",
      "Eco-friendly materials",
      "Cost-effective",
    ]);
     const [priceRows, setPriceRows] = useState([
        { quantity: "", month: "", price: "" },
      ]);
    const addRow = () =>
        setPriceRows([...priceRows, { quantity: "", month: "", price: "" }]);
      const removeRow = (i) =>
        setPriceRows(priceRows.filter((_, idx) => idx !== i));
    
      const schema = Yup.object({
        name: Yup.string().required(),
        subtitle: Yup.string().required(),
        description: Yup.string().required(),
      });
  
    // Extra benefits users can add
    const [extraBenefits, setExtraBenefits] = useState([""]);
  
    const [secondaryBenefits, setSecondaryBenefits] = useState([
      { emoji: "⭐", text: "" },
    ]);
    const [imageRows, setImageRows] = useState([{ text: "", file: null }]);
  
    // const handleBenefitChange = (index, value, type) => {
    //   const updated = [...type];
    //   updated[index] = value;
    //   type === primaryBenefits
    //     ? setPrimaryBenefits(updated)
    //     : setExtraBenefits(updated);
    // };

    const addSecondaryBenefit = () => {
  setSecondaryBenefits([...secondaryBenefits, { emoji: "⭐", text: "" }]);
};

    const handlePrimaryBenefitChange = (index, value) => {
  const updated = [...primaryBenefits];
  updated[index] = value;
  setPrimaryBenefits(updated);
};

const handleExtraBenefitChange = (index, value) => {
  const updated = [...extraBenefits];
  updated[index] = value;
  setExtraBenefits(updated);
};

const handleSecondaryBenefitChange = (index, field, value) => {
  const updated = [...secondaryBenefits];
  updated[index][field] = value;
  setSecondaryBenefits(updated);
};

   const deleteRow = (setter, index) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };
   const handleSave = (product) => {
    saveProduct(product);
    alert("Saved! Moving to Properties Step...");
    console.log({
      overview,
      primaryBenefits,
      extraBenefits,
      secondaryBenefits,
      imageRows,
    });
        Navigate("/products/product-list");
  };
  return (
    <>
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

                  {/* <p
                    className="add-text"
                    style={{ cursor: "pointer", color: "#1976d2" }}
                    onClick={() =>
                      addRow(setSecondaryBenefits, { emoji: "⭐", text: "" })
                    }
                  >
                    + Add Secondary Benefit
                  </p> */}
                  <p
  className="add-text"
  style={{ cursor: "pointer", color: "#1976d2" }}
  onClick={addSecondaryBenefit}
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
                  

                  {/* <Grid container spacing={2}>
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
                      //  onClick={() => setStep(step + 1)}
                    onClick={() => setStep(2)}

                      >
                        {step === 4 ? "Save Product" : "Next"}
                      </Button>
                    </Grid>
                  </Grid> */}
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
                        // onClick={() => step < 4 && setStep(step + 1)}
                         onClick={nextStep}
                      >
                        {step === 4 ? "Save Product" : "Next"}
                      </Button>
                    </Grid>
                  </Grid>



    </Form>
    )}
        </Formik>
    </>
  )
}

export default Benefits
