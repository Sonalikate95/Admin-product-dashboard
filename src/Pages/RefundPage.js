import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Avatar,
  Grid,
  Snackbar,
  Alert,
  Chip,
} from "@mui/material";
import ReceiptIcon from "@mui/icons-material/Receipt";

const RefundPage = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const [refunds] = useState([
    {
      id: 1,
      order: "ORD1234",
      amount: 25.5,
      status: "Completed",
      date: "2025-12-01",
    },
    {
      id: 2,
      order: "ORD5678",
      amount: 10.0,
      status: "Pending",
      date: "2025-12-05",
    },
    {
      id: 3,
      order: "ORD9012",
      amount: 50.0,
      status: "Failed",
      date: "2025-12-08",
    },
  ]);

  const handleSubmit = () => {
    setOpenSnackbar(true);
    setOrderNumber("");
    setAmount("");
    setReason("");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "success";
      case "Pending":
        return "warning";
      case "Failed":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <>
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        p: { xs: 3, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <Box display="flex" alignItems="center" gap={2}>
        <Avatar sx={{ bgcolor: "#1976d2" }}>
          <ReceiptIcon />
        </Avatar>
        <Typography variant="h4" gutterBottom sx={{ mb: 1 }}>
          Refund Request
        </Typography>
      </Box>

      <Card
        sx={{ width: "100%", maxWidth: 700, borderRadius: 3, boxShadow: 3 }}
      >
        <CardContent>
          <Typography variant="h5" mb={3}>
            Request a Refund
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Order Number"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Reason"
                multiline
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} display="flex" justifyContent="flex-end" gap={2}>
              <Button variant="outlined" color="secondary">
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card
        sx={{ width: "100%", maxWidth: 700, borderRadius: 3, boxShadow: 3 }}
      >
        <CardContent>
          <Typography variant="h5" mb={3}>
            Refund History
          </Typography>
          <Grid container spacing={2}>
            {refunds.map((r) => (
              <Grid
                item
                xs={12}
                key={r.id}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#f5f5f5",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography fontWeight="bold">{r.order}</Typography>
                  <Typography variant="body2">
                    ${r.amount.toFixed(2)}
                  </Typography>
                  <Typography variant="caption">{r.date}</Typography>
                </Box>
                <Chip label={r.status} color={getStatusColor(r.status)} />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success">Refund request submitted!</Alert>
      </Snackbar>
    </Box>
    </>
  );
};

export default RefundPage;
