import { useNavigate } from "react-router-dom";
import { Card, CardContent, Box, Typography, IconButton, Button, Stack, Rating, Chip } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ProductImage from "./ProductImage";
import { brand } from "../theme/theme";
import { useCart } from "../context/CartContext";

function avgRating(reviews) {
  if (!reviews || reviews.length === 0) return 0;
  return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const isWishlisted = wishlist.includes(product.id);
  const avg = avgRating(product.reviews);
  const discounted = product.offer?.percent
    ? Math.round(product.price * (1 - product.offer.percent / 100))
    : null;

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        border: `1px solid ${brand.line}`,
        boxShadow: "none",
        transition: "all 0.2s ease",
        "&:hover": { boxShadow: "0 10px 26px rgba(36,18,32,0.10)", transform: "translateY(-3px)" },
      }}
    >
      <Box sx={{ position: "relative", cursor: "pointer" }} onClick={() => navigate(`/products/${product.id}`)}>
        <ProductImage src={product.image} alt={product.name} />
        {product.offer && (
          <Chip
            label={product.offer.tag}
            size="small"
            sx={{ position: "absolute", top: 8, left: 8, bgcolor: brand.gold, color: "#fff", fontWeight: 700, fontSize: "0.68rem" }}
          />
        )}
        <IconButton
          size="small"
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          sx={{ position: "absolute", top: 8, right: 8, bgcolor: "#fff", "&:hover": { bgcolor: "#fff" }, boxShadow: "0 2px 6px rgba(36,18,32,0.15)" }}
        >
          {isWishlisted ? <FavoriteIcon fontSize="small" sx={{ color: brand.roseDeep }} /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </Box>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 0.75, flexGrow: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
          <Typography
            variant="caption"
            noWrap
            sx={{ color: brand.roseDeep, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}
          >
            {product.category}
          </Typography>
          {product.brand && (
            <Typography variant="caption" color="text.secondary" noWrap>· {product.brand}</Typography>
          )}
        </Stack>
        <Typography
          variant="subtitle1"
          onClick={() => navigate(`/products/${product.id}`)}
          sx={{
            fontWeight: 600, cursor: "pointer", lineHeight: 1.3, minHeight: "2.6em",
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}
        >
          {product.name}
        </Typography>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Rating value={avg} precision={0.5} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">({product.reviews.length})</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: "auto", pt: 1 }} flexWrap="wrap" rowGap={1}>
          <Stack direction="row" spacing={1} alignItems="baseline">
            <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>
              ₹{(discounted ?? product.price).toLocaleString("en-IN")}
            </Typography>
            {discounted && (
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "text.secondary", textDecoration: "line-through" }}>
                ₹{product.price.toLocaleString("en-IN")}
              </Typography>
            )}
          </Stack>
          <Button
            size="small"
            variant="outlined"
            onClick={() => addToCart(product.id, 1)}
            sx={{ borderColor: brand.ink, color: brand.ink, "&:hover": { bgcolor: brand.ink, color: "#fff", borderColor: brand.ink } }}
          >
            Add to bag
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
