import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
  Avatar,
} from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

const WalletPage = () => {
  const [balance] = useState(1250.75);
  const [transactions] = useState([
    { id: 1, description: "Coffee Shop", amount: -5.5, date: "2025-12-09" },
    { id: 2, description: "Salary", amount: 2000, date: "2025-12-01" },
    { id: 3, description: "Groceries", amount: -120.75, date: "2025-12-08" },
  ]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        p: { xs: 3, md: 5 },
      }}
    >
      <Box display="flex" alignItems="center" mb={4}>
        <AccountBalanceWalletIcon sx={{ fontSize: 40, mr: 2 }} />
        <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
          My Wallet
        </Typography>
      </Box>

      <Card
        sx={{
          width: "100%",
          mb: 4,
          bgcolor: "#47d219ff",
          color: "#fff",
          borderRadius: 3,
        }}
      >
        <CardContent>
          <Typography variant="h6">Current Balance</Typography>
          <Typography variant="h3" fontWeight="bold">
            ${balance.toFixed(2)}
          </Typography>
          <Box mt={3} display="flex" gap={2} flexWrap="wrap">
            <Button variant="contained" color="secondary">
              Add Funds
            </Button>
            <Button variant="outlined" color="inherit">
              Withdraw
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ width: "100%", borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>
            Recent Transactions
          </Typography>
          <List>
            {transactions.map((tx) => (
              <React.Fragment key={tx.id}>
                <ListItem>
                  <ListItemText primary={tx.description} secondary={tx.date} />
                  <Typography
                    color={tx.amount < 0 ? "error.main" : "success.main"}
                    fontWeight="bold"
                  >
                    {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                  </Typography>
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default WalletPage;
