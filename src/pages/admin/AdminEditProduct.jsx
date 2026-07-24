import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { useProducts } from "../../context/ProductContext";
import ProductForm from "./ProductForm";
import { brand } from "../../theme/theme";

export default function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, editProduct } = useProducts();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Box>
        <Typography sx={{ mb: 2 }}>Product not found.</Typography>
        <Button onClick={() => navigate("/admin/products")} variant="contained" sx={{ bgcolor: brand.ink }}>Back to products</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h4" sx={{ mb: 1 }}>Edit product</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>{product.name}</Typography>
      <ProductForm
        initial={product}
        onSubmit={(data) => {
          editProduct(product.id, data);
          navigate("/admin/products");
        }}
        submitLabel="Save changes"
      />
    </Box>
  );
}
