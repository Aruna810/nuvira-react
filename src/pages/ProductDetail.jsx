import { useState } from "react";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Container, Box, Typography, Button, Stack, IconButton, Rating,
  TextField, Divider, Paper,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ProductImage from "../components/ProductImage";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { brand } from "../theme/theme";

function avgRating(reviews) {
  if (!reviews || reviews.length === 0) return 0;
  return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addReview } = useProducts();
  const { wishlist, toggleWishlist, addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  const [qty, setQty] = useState(1);
  const [shade, setShade] = useState(product?.shades ? product.shades[0] : null);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 0, comment: "" });
  const [reviewError, setReviewError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Product not found</Typography>
        <Button component={RouterLink} to="/products" variant="contained" sx={{ bgcolor: brand.ink }}>Back to products</Button>
      </Container>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const avg = avgRating(product.reviews);

  function handleReviewSubmit(e) {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.comment.trim() || reviewForm.rating === 0) {
      setReviewError("Add your name, a rating, and a short comment.");
      return;
    }
    setReviewError("");
    addReview(product.id, { name: reviewForm.name, rating: reviewForm.rating, comment: reviewForm.comment, date: "Just now" });
    setReviewForm({ name: "", rating: 0, comment: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button startIcon={<ChevronLeftIcon />} onClick={() => navigate("/products")} sx={{ color: brand.inkSoft, mb: 3, fontWeight: 600 }}>
        Back to products
      </Button>

      <Stack direction={{ xs: "column", md: "row" }} spacing={6} sx={{ mb: 8 }}>
        <Box sx={{ flex: 1, borderRadius: 2, overflow: "hidden", height: { xs: 300, md: 420 } }}>
          <ProductImage src={product.image} alt={product.name} height="100%" />
        </Box>

        <Box sx={{ flex: 1.2 }}>
          <Typography variant="caption" sx={{ color: brand.roseDeep, fontWeight: 700, textTransform: "uppercase" }}>{product.category}</Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: "1.7rem", md: "2.1rem" }, my: 1.5 }}>{product.name}</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <Rating value={avg} precision={0.5} readOnly />
            <Typography variant="caption" color="text.secondary">{avg.toFixed(1)} · {product.reviews.length} reviews</Typography>
          </Stack>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 460, mb: 2 }}>{product.description}</Typography>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
            {product.offer?.percent ? (
              <>
                <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.3rem" }}>
                  ₹{Math.round(product.price * (1 - product.offer.percent / 100)).toLocaleString("en-IN")}
                </Typography>
                <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1rem", color: "text.secondary", textDecoration: "line-through" }}>
                  ₹{product.price.toLocaleString("en-IN")}
                </Typography>
              </>
            ) : (
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.3rem" }}>
                ₹{product.price.toLocaleString("en-IN")}
              </Typography>
            )}
            {product.offer && (
              <Box sx={{ bgcolor: brand.gold, color: "#fff", fontSize: "0.72rem", fontWeight: 700, px: 1.2, py: 0.4, borderRadius: 10 }}>
                {product.offer.tag}
              </Box>
            )}
          </Stack>

          {product.shades && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>Shade — {shade.name}</Typography>
              <Stack direction="row" spacing={1.5}>
                {product.shades.map((s) => (
                  <Box
                    key={s.name}
                    onClick={() => setShade(s)}
                    title={s.name}
                    sx={{
                      width: 28, height: 28, borderRadius: "50%", cursor: "pointer",
                      background: s.hex, border: "2px solid #fff",
                      boxShadow: shade.name === s.name ? `0 0 0 2px ${brand.ink}` : `0 0 0 1px ${brand.line}`,
                      transition: "transform 0.2s ease",
                      "&:hover": { transform: "translateY(-3px)" },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>Quantity</Typography>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ border: `1px solid ${brand.line}`, borderRadius: 10, px: 2, py: 0.5, width: "fit-content" }}>
              <IconButton size="small" onClick={() => setQty((q) => Math.max(1, q - 1))}><RemoveIcon fontSize="small" /></IconButton>
              <Typography>{qty}</Typography>
              <IconButton size="small" onClick={() => setQty((q) => q + 1)}><AddIcon fontSize="small" /></IconButton>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={1.5} sx={{ mb: 3 }}>
            <Button variant="contained" onClick={() => addToCart(product.id, qty)} sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}>
              Add to bag
            </Button>
            <Button
              variant="outlined"
              startIcon={isWishlisted ? <FavoriteIcon sx={{ color: brand.roseDeep }} /> : <FavoriteBorderIcon />}
              onClick={() => toggleWishlist(product.id)}
              sx={{ borderColor: brand.ink, color: brand.ink }}
            >
              {isWishlisted ? "In wishlist" : "Add to wishlist"}
            </Button>
          </Stack>

          <Stack spacing={0.75}>
            {["Vegan & cruelty-free", "Dermatologist tested", "Free shipping over ₹999"].map((t) => (
              <Typography key={t} variant="body2" color="text.secondary">— {t}</Typography>
            ))}
          </Stack>
        </Box>
      </Stack>

      <Divider sx={{ mb: 5 }} />

      <Box sx={{ maxWidth: 720 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>Reviews</Typography>
        {product.reviews.length === 0 ? (
          <Typography color="text.secondary" sx={{ mb: 4 }}>No reviews yet — be the first to share how it worked for you.</Typography>
        ) : (
          <Stack spacing={3} sx={{ mb: 5 }}>
            {product.reviews.map((r) => (
              <Box key={r.id}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Typography sx={{ fontWeight: 700 }}>{r.name}</Typography>
                  <Rating value={r.rating} readOnly size="small" />
                </Stack>
                <Typography variant="caption" color="text.secondary">{r.date}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{r.comment}</Typography>
              </Box>
            ))}
          </Stack>
        )}

        <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Write a review</Typography>
          <Box component="form" onSubmit={handleReviewSubmit}>
            <TextField
              fullWidth
              label="Your name"
              size="small"
              value={reviewForm.name}
              onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>Your rating</Typography>
              <Rating
                value={reviewForm.rating}
                onChange={(e, val) => setReviewForm({ ...reviewForm, rating: val || 0 })}
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Your review"
              size="small"
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              sx={{ mb: 2 }}
            />
            {reviewError && <Typography color="error" variant="body2" sx={{ mb: 2 }}>{reviewError}</Typography>}
            {submitted && <Typography sx={{ color: "#3B7A45", mb: 2 }} variant="body2">Thanks — your review is posted!</Typography>}
            <Button type="submit" variant="contained" sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}>
              Submit review
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
