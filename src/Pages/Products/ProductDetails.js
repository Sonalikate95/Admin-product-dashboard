import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Container,
  Typography,
  Radio,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import user from "../Products/assets/user-female.jpg";

const ProductDetails = ({ products, addNewProduct }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [anchor, setAnchor] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchor(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchor(null);
  };

  const handleEdit = () => {
    alert(`Edit ${selectedProduct.name}`);
    handleMenuClose();
  };

  const handleToggleActive = () => {
    alert(
      `Set ${selectedProduct.name} to ${
        selectedProduct.active ? "Inactive" : "Active"
      }`
    );
    handleMenuClose();
  };

  return (
    <Container sx={{ py: 2 }}>
      <Typography variant="h4" align="left" gutterBottom sx={{ mb: 1 }}>
        Product Details
      </Typography>

      {selectedProduct && (
        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img src={user} alt={selectedProduct.name} width={60} height={60} />
            <div>
              <Typography variant="h6" align="left">
                {selectedProduct.name}
              </Typography>
              <Typography variant="body2" align="left">
                {selectedProduct.description}
              </Typography>
              <Typography variant="body2" align="left">
                Status: {selectedProduct.active ? "Active" : "Inactive"}
              </Typography>
            </div>
          </div>
          <div>
            <IconButton onClick={handleMenuOpen}>
              <MoreVertIcon />
            </IconButton>
            <Menu
              anchorEl={anchor}
              open={Boolean(anchor)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleEdit}>Edit</MenuItem>
              <MenuItem onClick={handleToggleActive}>
                {selectedProduct.active ? "Set Inactive" : "Set Active"}
              </MenuItem>
            </Menu>
          </div>
        </Paper>
      )}

      <Typography variant="h5" align="left" gutterBottom sx={{ mb: 1 }}>
        Product List
      </Typography>

      <TextField
        label="Search Product"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={addNewProduct} color="primary">
                <AddIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        fullWidth
        sx={{ mb: 2 }}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products
            ?.filter(
              (product) =>
                product != null &&
                product.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Radio
                      checked={selectedProduct === product}
                      onChange={() => setSelectedProduct(product)}
                    />
                    <img src={user} alt="img" width={40} height={40} />
                    <span>{product.name}</span>
                  </div>
                </TableCell>

                <TableCell>{product.description}</TableCell>

                <TableCell>
                  <Button
                    onClick={() => alert(`Toggled active for ${product.name}`)}
                  >
                    {product.active ? "Active" : "Inactive"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </Container>
  );
};

export default ProductDetails;
