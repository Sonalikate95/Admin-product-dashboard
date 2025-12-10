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

const ConcernsPage = () => {
  const emptyConcern = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  const [concern, setConcern] = useState(emptyConcern);
  const [concernList, setConcernList] = useState([]);

  const handleChange = (e) => {
    setConcern({
      ...concern,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (
      !concern.name ||
      !concern.email ||
      !concern.subject ||
      !concern.message
    ) {
      alert("Please fill all fields!");
      return;
    }

    setConcernList([...concernList, concern]);
    alert("Concern submitted!");
    setConcern(emptyConcern);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f2f4f7",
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
        <Typography variant="h4" fontWeight="bold">
          Concerns
        </Typography>
        <Typography variant="subtitle1">
          Submit and manage concerns or issues
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Paper sx={{ padding: 4, marginBottom: 4 }}>
          <Typography variant="h6" fontWeight="bold" marginBottom={3}>
            Submit a Concern
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Your Name"
                name="name"
                value={concern.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={concern.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Concern Subject"
                name="subject"
                value={concern.subject}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Concern Details"
                name="message"
                multiline
                minRows={4}
                value={concern.message}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" size="large" onClick={handleSave}>
                Submit Concern
              </Button>
            </Grid>
          </Grid>
        </Paper>
        <Paper sx={{ padding: 4 }}>
          <Typography variant="h6" fontWeight="bold" marginBottom={3}>
            Submitted Concerns
          </Typography>

          {concernList.length === 0 ? (
            <Typography>No concerns submitted yet.</Typography>
          ) : (
            concernList.map((c, index) => (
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
                  {c.subject}
                </Typography>
                <Typography>
                  <strong>Name:</strong> {c.name}
                </Typography>
                <Typography>
                  <strong>Email:</strong> {c.email}
                </Typography>
                <Typography>
                  <strong>Message:</strong> {c.message}
                </Typography>
              </Box>
            ))
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default ConcernsPage;
