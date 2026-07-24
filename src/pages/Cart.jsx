import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { Container, Box, Typography, Button, Stack, IconButton, Paper, Divider, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import ProductImage from "../components/ProductImage";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { brand } from "../theme/theme";

export default function Cart() {
  const { products } = useProducts();
  const { cart, updateQty, removeFromCart, placeOrder } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(null);
  const [address, setAddress] = useState("");
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const items = cart.map((c) => ({ ...c, product: products.find((p) => p.id === c.id) })).filter((i) => i.product);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 999 ? 0 : 49;
  const total = subtotal + shipping;

  async function handleCheckout() {
    setCheckoutError("");
    setCheckingOut(true);
    try {
      const order = await placeOrder({
        items: items.map((i) => ({ id: i.id, name: i.product.name, price: i.product.price, qty: i.qty })),
        subtotal,
        shipping,
        total,
        customerName: user ? user.name : "Guest",
        customerEmail: user ? user.email : "guest@nuvira.com",
        address: address || "Not provided",
      });
      setPlaced(order);
    } catch (err) {
      setCheckoutError(err.message || "Could not place your order. Please try again.");
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>Your bag</Typography>

      {placed ? (
        <Paper elevation={0} sx={{ p: 4, border: `1px solid ${brand.line}`, borderRadius: 2, maxWidth: 480 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Order placed!</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Order <Box component="span" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>{placed.id}</Box> for ₹{placed.total.toLocaleString("en-IN")} has been recorded. A confirmation would land in your inbox.
          </Typography>
          <Button component={RouterLink} to="/products" variant="contained" sx={{ bgcolor: brand.ink }}>Continue shopping</Button>
        </Paper>
      ) : items.length === 0 ? (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Your bag is empty.</Typography>
          <Button component={RouterLink} to="/products" variant="contained" sx={{ bgcolor: brand.ink }}>Shop products</Button>
        </Box>
      ) : (
        <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems="flex-start">
          <Stack spacing={2} sx={{ flex: 1.7, width: "100%" }}>
            {items.map((i) => (
              <Paper key={i.id} elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, p: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ width: 80, height: 80, borderRadius: 1, overflow: "hidden", flexShrink: 0 }}>
                  <ProductImage src={i.product.image} alt={i.product.name} height={80} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography
                    sx={{ fontWeight: 600, cursor: "pointer" }}
                    onClick={() => navigate(`/products/${i.id}`)}
                  >
                    {i.product.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: brand.roseDeep, textTransform: "uppercase" }}>{i.product.category}</Typography>
                  <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem" }}>
                    ₹{i.product.price.toLocaleString("en-IN")}
                  </Typography>
                </Box>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ border: `1px solid ${brand.line}`, borderRadius: 10, px: 1 }}>
                  <IconButton size="small" onClick={() => updateQty(i.id, -1)}><RemoveIcon fontSize="small" /></IconButton>
                  <Typography>{i.qty}</Typography>
                  <IconButton size="small" onClick={() => updateQty(i.id, 1)}><AddIcon fontSize="small" /></IconButton>
                </Stack>
                <IconButton onClick={() => removeFromCart(i.id)} aria-label="Remove item"><DeleteOutlineIcon /></IconButton>
              </Paper>
            ))}
          </Stack>

          <Paper elevation={0} sx={{ flex: 1, width: "100%", border: `1px solid ${brand.line}`, borderRadius: 2, p: 3, position: { md: "sticky" }, top: { md: 96 } }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Order summary</Typography>
            <TextField
              fullWidth
              size="small"
              label="Delivery address"
              placeholder="Flat / street / city / pincode"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Subtotal</Typography><Typography variant="body2" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>₹{subtotal.toLocaleString("en-IN")}</Typography></Stack>
              <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Shipping</Typography><Typography variant="body2" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>{shipping === 0 ? "Free" : `₹${shipping}`}</Typography></Stack>
              <Divider sx={{ my: 1 }} />
              <Stack direction="row" justifyContent="space-between"><Typography sx={{ fontWeight: 700 }}>Total</Typography><Typography sx={{ fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>₹{total.toLocaleString("en-IN")}</Typography></Stack>
            </Stack>
            {checkoutError && <Typography color="error" variant="body2" sx={{ mt: 2 }}>{checkoutError}</Typography>}
            <Button fullWidth variant="contained" onClick={handleCheckout} disabled={checkingOut} sx={{ mt: 3, bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}>
              {checkingOut ? "Placing order…" : "Checkout"}
            </Button>
          </Paper>
        </Stack>
      )}
    </Container>
  );
}
