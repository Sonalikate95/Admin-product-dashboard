import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const doctors = [
  "Dr. John Smith (Cardiology)",
  "Dr. Sarah Johnson (Dermatology)",
  "Dr. Michael Lee (Orthopedics)",
  "Dr. Emily Clark (Pediatrics)",
];

const Appointments = () => {
  const [appointment, setAppointment] = useState({
    patientName: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Appointment Saved:", appointment);
    alert("Appointment booked successfully!");
    setAppointment({
      patientName: "",
      doctor: "",
      date: "",
      time: "",
      reason: "",
    });
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#eef1f5",
        paddingY: 4,
      }}
    >
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#47d219ff",
          color: "#fff",
          padding: 3,
          marginBottom: 4,
        }}
      >
        <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
          Appointments
        </Typography>
        <Typography variant="subtitle1">
          Schedule and manage appointments
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Paper sx={{ padding: 4 }}>
          <Typography variant="h6" fontWeight="bold" marginBottom={3}>
            Book an Appointment
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Patient Name"
                name="patientName"
                value={appointment.patientName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Select Doctor"
                name="doctor"
                value={appointment.doctor}
                onChange={handleChange}
              >
                {doctors.map((doc, index) => (
                  <MenuItem key={index} value={doc}>
                    {doc}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Date"
                type="date"
                name="date"
                InputLabelProps={{ shrink: true }}
                value={appointment.date}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Time"
                type="time"
                name="time"
                InputLabelProps={{ shrink: true }}
                value={appointment.time}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Appointment Reason"
                name="reason"
                multiline
                minRows={3}
                value={appointment.reason}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" size="large" onClick={handleSave}>
                Book Appointment
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Appointments;
