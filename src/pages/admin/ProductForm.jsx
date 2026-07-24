import { useState } from "react";
import { Box, Typography, TextField, Button, MenuItem, Paper, Stack, IconButton, Switch, FormControlLabel } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import ImageUploadField from "../../components/ImageUploadField";
import { brand } from "../../theme/theme";

const CATEGORIES = ["Skincare", "Makeup", "Hair Care", "Fragrance", "Beauty Tools"];

// Shared by "Add product" and "Edit product" — `initial` is null for a new
// product, or an existing product object when editing.
export default function ProductForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    name: initial?.name || "",
    brand: initial?.brand || "",
    category: initial?.category || "Skincare",
    price: initial?.price ?? "",
    image: initial?.image || null,
    description: initial?.description || "",
    hasOffer: !!initial?.offer,
    offerTag: initial?.offer?.tag || "",
    offerPercent: initial?.offer?.percent ?? "",
  });
  const [shades, setShades] = useState(initial?.shades || []);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function addShadeRow() {
    setShades((prev) => [...prev, { name: "", hex: "#C2707E" }]);
  }
  function updateShade(i, field, value) {
    setShades((prev) => prev.map((s, idx) => (idx === i ? { ...s, [field]: value } : s)));
  }
  function removeShade(i) {
    setShades((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.category || !form.price || !form.description.trim()) {
      setError("Fill in name, category, price and description.");
      return;
    }
    const priceNum = Number(form.price);
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      setError("Enter a valid price in rupees.");
      return;
    }
    setError("");

    onSubmit({
      name: form.name.trim(),
      brand: form.brand.trim() || "Nuvira",
      category: form.category,
      price: priceNum,
      image: form.image,
      description: form.description.trim(),
      shades: shades.length > 0 ? shades.filter((s) => s.name.trim()) : undefined,
      offer: form.hasOffer && (form.offerTag.trim() || form.offerPercent)
        ? { tag: form.offerTag.trim() || `${form.offerPercent}% OFF`, percent: Number(form.offerPercent) || 0 }
        : undefined,
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);

    if (!initial) {
      // Fresh "add" form — clear it out so the admin can add the next one.
      setForm({
        name: "", brand: "", category: "Skincare", price: "", image: null,
        description: "", hasOffer: false, offerTag: "", offerPercent: "",
      });
      setShades([]);
    }
  }

  return (
    <Paper elevation={0} component="form" onSubmit={handleSubmit} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, p: 4 }}>
      <TextField
        fullWidth label="Product name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        sx={{ mb: 2.5 }}
      />
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ mb: 2.5 }}>
        <TextField
          fullWidth label="Brand" placeholder="e.g. Lumiere" value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
        />
        <TextField
          select fullWidth label="Category" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Stack>
      <TextField
        fullWidth label="Price (₹)" type="number" value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        sx={{ mb: 2.5 }}
      />

      <ImageUploadField label="Product image" value={form.image} onChange={(img) => setForm({ ...form, image: img })} />

      <TextField
        fullWidth multiline rows={3} label="Description" value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        sx={{ mb: 3 }}
      />

      <Typography variant="subtitle2" sx={{ mb: 1.5 }}>Shades (optional — for makeup with color variants)</Typography>
      <Stack spacing={1.5} sx={{ mb: 2 }}>
        {shades.map((s, i) => (
          <Stack direction="row" spacing={1.5} alignItems="center" key={i}>
            <TextField size="small" label="Shade name" value={s.name} onChange={(e) => updateShade(i, "name", e.target.value)} sx={{ flex: 1 }} />
            <TextField size="small" label="Hex color" value={s.hex} onChange={(e) => updateShade(i, "hex", e.target.value)} sx={{ width: 130 }} />
            <Box sx={{ width: 28, height: 28, borderRadius: "50%", bgcolor: s.hex, border: `1px solid ${brand.line}` }} />
            <IconButton size="small" onClick={() => removeShade(i)}><DeleteOutlineIcon fontSize="small" /></IconButton>
          </Stack>
        ))}
      </Stack>
      <Button startIcon={<AddIcon />} onClick={addShadeRow} size="small" sx={{ color: brand.roseDeep, mb: 3 }}>
        Add a shade
      </Button>

      <Typography variant="subtitle2" sx={{ mb: 1 }}>Offer</Typography>
      <FormControlLabel
        control={<Switch checked={form.hasOffer} onChange={(e) => setForm({ ...form, hasOffer: e.target.checked })} />}
        label="Show a promotional badge on this product"
        sx={{ mb: 1.5 }}
      />
      {form.hasOffer && (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ mb: 1 }}>
          <TextField
            fullWidth label="Badge text" placeholder="e.g. 20% OFF or Buy 1 Get 1" value={form.offerTag}
            onChange={(e) => setForm({ ...form, offerTag: e.target.value })}
          />
          <TextField
            fullWidth label="Discount % (for price display, optional)" type="number" value={form.offerPercent}
            onChange={(e) => setForm({ ...form, offerPercent: e.target.value })}
          />
        </Stack>
      )}

      {error && <Typography color="error" variant="body2" sx={{ mt: 2 }}>{error}</Typography>}
      {success && <Typography sx={{ color: "#3B7A45", mt: 2 }}>Saved — changes are live on the storefront.</Typography>}

      <Button type="submit" variant="contained" sx={{ mt: 3, bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}>
        {submitLabel}
      </Button>
    </Paper>
  );
}
