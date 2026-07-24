import { Link as RouterLink } from "react-router-dom";
import { Container, Box, Typography, Button, Grid } from "@mui/material";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { brand } from "../theme/theme";

export default function Wishlist() {
  const { products } = useProducts();
  const { wishlist } = useCart();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>Your wishlist</Typography>
      {items.length === 0 ? (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Nothing saved yet. Tap the heart on any product to keep it here.</Typography>
          <Button component={RouterLink} to="/products" variant="contained" sx={{ bgcolor: brand.ink }}>Browse products</Button>
        </Box>
      ) : (
        <Grid container spacing={3} alignItems="stretch">
          {items.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
