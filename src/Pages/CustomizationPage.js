import React, { useState } from "react";
import {
  Box,
  Typography,
  Slider,
  Switch,
  Avatar,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";

const CustomizationPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [volume, setVolume] = useState(40);
  const [themeColor, setThemeColor] = useState("#ff4081");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSave = () => setOpenSnackbar(true);

  const colorOptions = ["#ff4081", "#3f51b5", "#4caf50", "#ff9800", "#9c27b0"];

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: darkMode ? "#1a1a1a" : "#f5f5f5",
        color: darkMode ? "#fff" : "#000",
        p: { xs: 3, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Typography variant="h3" fontWeight="bold" textAlign="center">
        Customize Your Experience
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        maxWidth={500}
      >
        <Typography>Dark Mode</Typography>
        <Switch
          checked={darkMode}
          onChange={(e) => setDarkMode(e.target.checked)}
        />
      </Box>

      <Box width="100%" maxWidth={500}>
        <Typography gutterBottom>Volume</Typography>
        <Slider
          value={volume}
          onChange={(e, val) => setVolume(val)}
          valueLabelDisplay="auto"
        />
      </Box>

      <Box width="100%" maxWidth={500}>
        <Typography gutterBottom>Theme Color</Typography>
        <Box display="flex" gap={2} flexWrap="wrap">
          {colorOptions.map((c) => (
            <Avatar
              key={c}
              sx={{
                bgcolor: c,
                width: 40,
                height: 40,
                cursor: "pointer",
                border: themeColor === c ? "2px solid #000" : "none",
                transition: "all 0.2s",
                "&:hover": { transform: "scale(1.2)" },
              }}
              onClick={() => setThemeColor(c)}
            />
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          maxWidth: 500,
          height: 200,
          borderRadius: 3,
          bgcolor: themeColor,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 24,
          mt: 4,
        }}
      >
        Live Preview
      </Box>

      <Button variant="contained" onClick={handleSave} sx={{ mt: 3 }}>
        Save Changes
      </Button>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success">Settings saved successfully!</Alert>
      </Snackbar>
    </Box>
  );
};

export default CustomizationPage;
