// src/pages/AddSweet.js
import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Box,
  Grid,
  Typography,
  Paper,
} from "@mui/material";
import api from "../services/api";

const emptyForm = { name: "", category: "", price: "", quantity: "" };

const AddSweet = () => {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity, 10),
      };
      await api.post("/sweets", payload); // POST /api/sweets (admin‑only).[file:22]
      setForm(emptyForm);
      setMessage("Sweet added successfully");
    } catch (err) {
      setMessage("Failed to add sweet (are you logged in as admin?)");
    }
  };

  return (
    <Container sx={{ mt: 2 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" mb={2}>
          Add Sweet
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Name"
                name="name"
                fullWidth
                value={form.name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Category"
                name="category"
                fullWidth
                value={form.category}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Price"
                name="price"
                type="number"
                fullWidth
                value={form.price}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Quantity"
                name="quantity"
                type="number"
                fullWidth
                value={form.quantity}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Add Sweet
          </Button>
          {message && (
            <Typography mt={1} color="primary">
              {message}
            </Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default AddSweet;
