// src/components/SweetCard.js
import { Card, CardContent, Typography, Button, Stack } from "@mui/material";

const SweetCard = ({ sweet, onPurchase }) => {
  const isOutOfStock = sweet.quantity === 0;

  return (
    <Card sx={{ minWidth: 250 }}>
      <CardContent>
        <Typography variant="h6">{sweet.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          Category: {sweet.category}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Price: ₹{sweet.price}
        </Typography>
        <Typography
          variant="body2"
          color={isOutOfStock ? "error.main" : "text.secondary"}
        >
          Quantity: {sweet.quantity}
        </Typography>
        <Stack direction="row" justifyContent="flex-end" mt={2}>
          <Button
            variant="contained"
            disabled={isOutOfStock}
            onClick={() => onPurchase(sweet)}
          >
            {isOutOfStock ? "Out of stock" : "Purchase"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default SweetCard;
