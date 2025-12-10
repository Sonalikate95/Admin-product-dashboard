import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
} from "@mui/material";

const PatientPage = () => {
  const emptyPatient = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
  };

  const [patient, setPatient] = useState(emptyPatient);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Patient Data:", patient);
    alert("Patient saved!");
    setPatient(emptyPatient);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f7f7f7",
        paddingY: 4,
      }}
    >
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#47d219ff",
          padding: 3,
          color: "#fff",
          marginBottom: 4,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Patient Information
        </Typography>
        <Typography variant="subtitle1">
          Manage and view patient details
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Paper sx={{ padding: 4 }}>
          <Typography variant="h6" marginBottom={3} fontWeight="bold">
            Patient Details
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="First Name"
                name="firstName"
                value={patient.firstName}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={patient.lastName}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={patient.phone}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={patient.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                multiline
                minRows={3}
                value={patient.address}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" size="large" onClick={handleSave}>
                Save Patient
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default PatientPage;
