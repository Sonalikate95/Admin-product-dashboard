import React, { useState } from "react";
import {
  Button,
  IconButton,
  Paper,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DownloadIcon from "@mui/icons-material/Download";
import "../../styles/ProductList.css";
import user from "../assets/user-female.jpg";

export default function ProductList({ products, addNewProduct }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [productList, setProductList] = useState(products);

  const filteredProducts = products.filter((product) =>
    product?.name?.toLowerCase().includes(search.toLowerCase())
  );

  // const filteredProducts = products.filter(product => product?.name);
  // console.log(filteredProducts);

  return (
    <div className="product-list-container">
      <TableContainer component={Paper} className="product-table">
        <div className="search-row">
          <h2>Product List</h2>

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
          />
          <div className="right-section">
            <IconButton
              color="primary"
              onClick={() => alert("Download clicked")}
            >
              <DownloadIcon />
            </IconButton>
          </div>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Select</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p, idx) => {
                const actualIndex = productList.indexOf(p);
                return (
                  <TableRow key={idx}>
                    <TableCell>
                      <Radio
                        checked={selectedProduct === actualIndex}
                        onChange={() => setSelectedProduct(actualIndex)}
                      />
                    </TableCell>
                    <TableCell>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <img
                          src={user}
                          alt="img"
                          style={{
                            width: "50px",
                            height: "50px",
                            borderRadius: "50%",
                          }}
                        />
                        {p.name}
                      </div>
                    </TableCell>
                    <TableCell>{p.description}</TableCell>
                    <TableCell>
                      <Button
                        onClick={() => alert(`Toggled active for ${p.name}`)}
                      >
                        {p.active ? "Inactive" : "Active"}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
