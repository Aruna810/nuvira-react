import { Box, Typography } from "@mui/material";
import { useProducts } from "../../context/ProductContext";
import ProductForm from "./ProductForm";

export default function AdminAddProduct() {
  const { addProduct } = useProducts();

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h4" sx={{ mb: 1 }}>Add a product</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        New products appear on the storefront immediately — no restart needed.
      </Typography>
      <ProductForm onSubmit={(data) => addProduct(data)} submitLabel="Add product" />
    </Box>
  );
}
