import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button
} from "@mui/material";

const CouponsPage = () => {
  const emptyCoupon = {
    title: "",
    code: "",
    discount: "",
    expiry: "",
  };

  const [coupon, setCoupon] = useState(emptyCoupon);
  const [couponList, setCouponList] = useState([]);

  const handleChange = (e) => {
    setCoupon({
      ...coupon,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!coupon.title || !coupon.code || !coupon.discount || !coupon.expiry) {
      alert("Please fill all fields!");
      return;
    }

    const newList = [...couponList, coupon];
    setCouponList(newList);
    alert("Coupon Saved!");
    setCoupon(emptyCoupon);
  };

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", backgroundColor: "#f5f6fa", paddingY: 4 }}>

      <Box
        sx={{
          width: "100%",
          backgroundColor: "#47d219ff",
          color: "#fff",
          padding: 3,
          marginBottom: 4,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Coupons
        </Typography>
        <Typography variant="subtitle1">
          Create and manage discount coupons
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Paper sx={{ padding: 4, marginBottom: 4 }}>
          <Typography variant="h6" fontWeight="bold" marginBottom={3}>
            Add New Coupon
          </Typography>

          <Grid container spacing={3}>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Coupon Title"
                name="title"
                value={coupon.title}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Coupon Code"
                name="code"
                value={coupon.code}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Discount (%)"
                type="number"
                name="discount"
                value={coupon.discount}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Expiry Date"
                type="date"
                name="expiry"
                InputLabelProps={{ shrink: true }}
                value={coupon.expiry}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" size="large" onClick={handleSave}>
                Save Coupon
              </Button>
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ padding: 4 }}>
          <Typography variant="h6" fontWeight="bold" marginBottom={3}>
            Saved Coupons
          </Typography>

          {couponList.length === 0 ? (
            <Typography>No coupons added yet.</Typography>
          ) : (
            couponList.map((c, index) => (
              <Box
                key={index}
                sx={{
                  padding: 2,
                  marginBottom: 2,
                  border: "1px solid #ccc",
                  borderRadius: 2,
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold">
                  {c.title}
                </Typography>
                <Typography>Code: {c.code}</Typography>
                <Typography>Discount: {c.discount}%</Typography>
                <Typography>Expiry: {c.expiry}</Typography>
              </Box>
            ))
          )}
        </Paper>

      </Container>
    </Box>
  );
};

export default CouponsPage;
