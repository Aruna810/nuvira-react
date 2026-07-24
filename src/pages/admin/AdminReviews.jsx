import { Box, Typography, Paper, Stack, Rating, Chip } from "@mui/material";
import { useProducts } from "../../context/ProductContext";
import { brand } from "../../theme/theme";

export default function AdminReviews() {
  const { products } = useProducts();

  const allReviews = products
    .flatMap((p) => p.reviews.map((r) => ({ ...r, productName: p.name, productId: p.id })))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1 }}>Customer reviews</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        {allReviews.length} review{allReviews.length === 1 ? "" : "s"} across {products.length} products.
      </Typography>

      {allReviews.length === 0 ? (
        <Typography color="text.secondary">No reviews yet.</Typography>
      ) : (
        <Stack spacing={2}>
          {allReviews.map((r, i) => (
            <Paper key={i} elevation={0} sx={{ p: 2.5, border: `1px solid ${brand.line}`, borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" rowGap={1}>
                <Box>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Typography sx={{ fontWeight: 700 }}>{r.name}</Typography>
                    <Rating value={r.rating} readOnly size="small" />
                  </Stack>
                  <Chip label={r.productName} size="small" sx={{ mt: 0.5, bgcolor: brand.surface }} />
                </Box>
                <Typography variant="caption" color="text.secondary">{r.date}</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{r.comment}</Typography>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}
