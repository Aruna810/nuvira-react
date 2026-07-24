import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Container, Box, Typography, TextField, InputAdornment, Chip, Stack, Grid } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";
import { brand } from "../theme/theme";

export default function Products() {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "all");

  // Keep the URL in sync so links like /products?brand=Lumiere or a
  // shared link with a search term pre-fill correctly on load.
  useEffect(() => {
    const params = {};
    if (query) params.q = query;
    if (category !== "all") params.category = category;
    if (selectedBrand !== "all") params.brand = selectedBrand;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category, selectedBrand]);

  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];
  const brands = ["all", ...Array.from(new Set(products.map((p) => p.brand).filter(Boolean)))];

  const filtered = products.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCat = category === "all" || p.category === category;
    const matchesBrand = selectedBrand === "all" || p.brand === selectedBrand;
    return matchesQuery && matchesCat && matchesBrand;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: brand.roseDeep }}>
        Full catalog
      </Typography>
      <Typography variant="h4" sx={{ mt: 1, mb: 4 }}>All products</Typography>

      <Stack spacing={2} sx={{ mb: 4 }}>
        <TextField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          size="small"
          fullWidth
          sx={{ maxWidth: 400, bgcolor: "#fff", "& .MuiOutlinedInput-root": { borderRadius: 10 } }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
            endAdornment: query ? (
              <InputAdornment position="end">
                <ClearIcon fontSize="small" style={{ cursor: "pointer" }} onClick={() => setQuery("")} />
              </InputAdornment>
            ) : null,
          }}
        />

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>Category</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
            {categories.map((c) => (
              <Chip
                key={c}
                label={c === "all" ? "All" : c}
                onClick={() => setCategory(c)}
                sx={
                  category === c
                    ? { bgcolor: brand.ink, color: "#fff" }
                    : { borderColor: brand.line, color: brand.inkSoft }
                }
                variant={category === c ? "filled" : "outlined"}
              />
            ))}
          </Stack>
        </Box>

        {brands.length > 1 && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>Brand</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
              {brands.map((b) => (
                <Chip
                  key={b}
                  label={b === "all" ? "All brands" : b}
                  onClick={() => setSelectedBrand(b)}
                  sx={
                    selectedBrand === b
                      ? { bgcolor: brand.roseDeep, color: "#fff" }
                      : { borderColor: brand.line, color: brand.inkSoft }
                  }
                  variant={selectedBrand === b ? "filled" : "outlined"}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {filtered.length} product{filtered.length === 1 ? "" : "s"}
      </Typography>

      {filtered.length === 0 ? (
        <Box sx={{ py: 8, textAlign: "center", color: "text.secondary" }}>
          <Typography>No products match your filters.</Typography>
        </Box>
      ) : (
        <Grid container spacing={3} alignItems="stretch">
          {filtered.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
