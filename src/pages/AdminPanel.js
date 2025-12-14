// src/pages/AdminPanel.js
import { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Box,
  Grid,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import api from "../services/api";

const emptyForm = { name: "", category: "", price: "", quantity: "" };

const AdminPanel = () => {
  const [sweets, setSweets] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchSweets = async () => {
    const res = await api.get("/sweets/");
    setSweets(res.data);
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity, 10),
    };
    if (editingId) {
      await api.put(`/sweets/${editingId}`, payload);
    } else {
      await api.post("/sweets/", payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    fetchSweets();
  };

  const handleEdit = (sweet) => {
    setEditingId(sweet.id);
    setForm({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/sweets/${id}`);
    fetchSweets();
  };

  const handleRestock = async (id) => {
    await api.post(`/sweets/${id}/restock/`, { amount: 1 });
    fetchSweets();
  };

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h4" mb={2}>
        Admin Panel
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" mb={2}>
          {editingId ? "Edit Sweet" : "Add Sweet"}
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
            {editingId ? "Update" : "Add"}
          </Button>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          Sweets List
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sweets.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.name}</TableCell>
                <TableCell>{s.category}</TableCell>
                <TableCell>₹{s.price}</TableCell>
                <TableCell>{s.quantity}</TableCell>
                <TableCell>
                  <Button size="small" onClick={() => handleEdit(s)}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </Button>
                  <Button size="small" onClick={() => handleRestock(s.id)}>
                    Restock +1
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default AdminPanel;
