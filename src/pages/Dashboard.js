// src/pages/Dashboard.js
import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  TextField,
  Box,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import api from "../services/api";
import SweetCard from "../components/SweetCard";

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const fetchSearch = async (value) => {
    const res = await api.get("/sweets/search", {
      params: { name: value || undefined },
    });
    setSweets(res.data);
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handlePurchase = async (sweet) => {
    try {
      await api.post(`/sweets/${sweet.id}/purchase/`, { quantity: 1 });
      setMessage("Purchase successful");
      fetchSweets();
    } catch (e) {
      setMessage("Purchase failed");
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim() === "") {
      fetchSweets();
    } else {
      fetchSearch(value);
    }
  };

  const handleCloseMessage = () => setMessage("");

  return (
    <Container sx={{ mt: 2 }}>
      <Box mb={3}>
        <Typography variant="h4" mb={1}>
          Available Sweets
        </Typography>
        <TextField
          label="Search by name"
          fullWidth
          value={search}
          onChange={handleSearchChange}
        />
      </Box>
      <Grid container spacing={2}>
        {sweets.map((sweet) => (
          <Grid item xs={12} sm={6} md={4} key={sweet.id}>
            <SweetCard sweet={sweet} onPurchase={handlePurchase} />
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={!!message}
        autoHideDuration={3000}
        onClose={handleCloseMessage}
      >
        <Alert severity="info" onClose={handleCloseMessage}>
          {message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Dashboard;
