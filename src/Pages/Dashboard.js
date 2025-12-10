import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Box } from "@mui/material";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchedProducts = [
      { name: "Product 1", category: "Electronics", price: "$100" },
      { name: "Product 2", category: "Clothing", price: "$50" },
      { name: "Product 3", category: "Accessories", price: "$25" },
      { name: "Product 1", category: "Electronics", price: "$100" },
      { name: "Product 2", category: "Clothing", price: "$50" },
      { name: "Product 3", category: "Accessories", price: "$25" },
      { name: "Product 1", category: "Electronics", price: "$100" },
      { name: "Product 2", category: "Clothing", price: "$50" },
      { name: "Product 3", category: "Accessories", price: "$25" },
    ];

    const fetchedDoctors = [
      {
        name: "Dr. John",
        specialty: "Cardiologist",
        contact: "john@example.com",
      },
      {
        name: "Dr. Jane",
        specialty: "Dermatologist",
        contact: "jane@example.com",
      },
      {
        name: "Dr. Robert",
        specialty: "Neurologist",
        contact: "robert@example.com",
      },
      {
        name: "Dr. John",
        specialty: "Cardiologist",
        contact: "john@example.com",
      },
      {
        name: "Dr. Jane",
        specialty: "Dermatologist",
        contact: "jane@example.com",
      },
      {
        name: "Dr. Robert",
        specialty: "Neurologist",
        contact: "robert@example.com",
      },
      {
        name: "Dr. John",
        specialty: "Cardiologist",
        contact: "john@example.com",
      },
      {
        name: "Dr. Jane",
        specialty: "Dermatologist",
        contact: "jane@example.com",
      },
      {
        name: "Dr. Robert",
        specialty: "Neurologist",
        contact: "robert@example.com",
      },
    ];

    setProducts(fetchedProducts);
    setDoctors(fetchedDoctors);
  }, []);

  return (
    <Box sx={{ p: 3, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Prdouct Admin Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              bgcolor: "#1976d2",
              color: "#fff",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" sx={{ opacity: 0.8 }}>
                Total Products
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                {products.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              bgcolor: "#47d219ff",
              color: "#fff",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" sx={{ opacity: 0.8 }}>
                Total Doctors
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                {doctors.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
