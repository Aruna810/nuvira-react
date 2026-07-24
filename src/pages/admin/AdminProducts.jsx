import { Link as RouterLink } from "react-router-dom";
import { Box, Typography, Paper, Stack, IconButton, Chip } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ProductImage from "../../components/ProductImage";
import { useProducts } from "../../context/ProductContext";
import { brand } from "../../theme/theme";

export default function AdminProducts() {
  const { products, deleteProduct } = useProducts();

  function handleDelete(id, name) {
    if (window.confirm(`Delete "${name}"? This can't be undone.`)) deleteProduct(id);
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>Products ({products.length})</Typography>
      <Stack spacing={1.5}>
        {products.map((p) => (
          <Paper key={p.id} elevation={0} sx={{ p: 1.5, border: `1px solid ${brand.line}`, borderRadius: 2, display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ width: 56, height: 56, borderRadius: 1, overflow: "hidden", flexShrink: 0 }}>
              <ProductImage src={p.image} alt={p.name} height={56} />
            </Box>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600 }}>{p.name}</Typography>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" rowGap={0.5}>
                <Chip label={p.category} size="small" sx={{ bgcolor: brand.surface }} />
                {p.brand && <Chip label={p.brand} size="small" variant="outlined" />}
                {p.offer && <Chip label={p.offer.tag} size="small" sx={{ bgcolor: brand.gold, color: "#fff" }} />}
                <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>₹{p.price.toLocaleString("en-IN")}</Typography>
              </Stack>
            </Box>
            <IconButton component={RouterLink} to={`/admin/products/${p.id}/edit`} aria-label="Edit product">
              <EditOutlinedIcon />
            </IconButton>
            <IconButton onClick={() => handleDelete(p.id, p.name)} aria-label="Delete product">
              <DeleteOutlineIcon />
            </IconButton>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
