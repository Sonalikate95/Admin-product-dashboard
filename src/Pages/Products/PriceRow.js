import React from "react";
import { Grid, TextField, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function PriceRow({ row, index, updateRow, removeRow }) {
  return (
    <Grid container spacing={2} mt={1}>
      <Grid item xs={4}>
        <TextField
          fullWidth
          label="Quantity"
          value={row.quantity}
          onChange={(e) => updateRow(index, "quantity", e.target.value)}
        />
      </Grid>

      <Grid item xs={4}>
        <TextField
          fullWidth
          label="Month"
          value={row.month}
          onChange={(e) => updateRow(index, "month", e.target.value)}
        />
      </Grid>

      <Grid item xs={3}>
        <TextField
          fullWidth
          label="Price"
          value={row.price}
          onChange={(e) => updateRow(index, "price", e.target.value)}
        />
      </Grid>

      <Grid item xs={1}>
        <IconButton color="error" onClick={() => removeRow(index)}>
          <DeleteIcon />
        </IconButton>
      </Grid>
    </Grid>
  );
}
