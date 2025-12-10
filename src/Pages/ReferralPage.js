import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Snackbar,
  Alert,
  TextField,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ShareIcon from "@mui/icons-material/Share";

const ReferralPage = () => {
  const referralCode = "ABC123";
  const referralLink = `https://yourapp.com/signup?ref=${referralCode}`;

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setOpenSnackbar(true);
  };

  return (
    <>
    <Box sx={{ p: 4, width: "100%", bgcolor: "#f7f7f7" }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Referral Program
      </Typography>
      <Card sx={{ mb: 4, width: "100%" }}>
        <CardContent>
          <Typography variant="h6" mb={2}>
            Your Referral Link
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={9}>
              <TextField fullWidth value={referralLink} InputProps={{ readOnly: true }} />
            </Grid>

            <Grid item xs={12} sm={3}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<ContentCopyIcon />}
                onClick={handleCopy}
              >
                Copy
              </Button>
            </Grid>
          </Grid>

          <Box mt={3} display="flex" gap={2} flexWrap="wrap">
            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              onClick={() =>
                window.open(
                  `https://wa.me/?text=Join%20me%20using%20this%20link:%20${referralLink}`,
                  "_blank"
                )
              }
            >
              WhatsApp
            </Button>

            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              onClick={() =>
                window.open(
                  `https://www.facebook.com/sharer/sharer.php?u=${referralLink}`,
                  "_blank"
                )
              }
            >
              Facebook
            </Button>

            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              onClick={() =>
                window.open(
                  `https://twitter.com/intent/tweet?url=${referralLink}&text=Use%20my%20referral!`,
                  "_blank"
                )
              }
            >
              Twitter
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ width: "100%" }}>
        <CardContent>
          <Typography variant="h6" mb={2}>
            Your Stats
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <Box textAlign="center">
                <Typography variant="h4" fontWeight="bold">
                  25
                </Typography>
                <Typography color="text.secondary">People Referred</Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box textAlign="center">
                <Typography variant="h4" fontWeight="bold">
                  10
                </Typography>
                <Typography color="text.secondary">Successful Signups</Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box textAlign="center">
                <Typography variant="h4" fontWeight="bold">
                  $50
                </Typography>
                <Typography color="text.secondary">Rewards Earned</Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success">Referral link copied!</Alert>
      </Snackbar>
    </Box>
    </>
  );
};

export default ReferralPage;
