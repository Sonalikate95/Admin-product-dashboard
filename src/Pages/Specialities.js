import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

const specialities = [
  { name: "Cardiology", desc: "Heart and vascular system care." },
  { name: "Dermatology", desc: "Skin, hair, and nail treatments." },
  { name: "Neurology", desc: "Brain and nervous system care." },
  { name: "Orthopedics", desc: "Bone and joint treatments." },
  { name: "Pediatrics", desc: "Children’s health and wellness." },
  { name: "Radiology", desc: "Medical imaging and diagnostics." },
  { name: "Oncology", desc: "Cancer diagnosis and treatment." },
  { name: "Gynecology", desc: "Women's reproductive health." },
];

const SpecialitiesPage = () => {
  return (
    <Box sx={{ width: "100%", minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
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
          Medical Specialities
        </Typography>
        <Typography variant="subtitle1">
          Explore available healthcare departments
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Grid container spacing={3}>
          {specialities.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  "&:hover": { boxShadow: 6, cursor: "pointer" },
                }}
              >
                <CardContent>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default SpecialitiesPage;
