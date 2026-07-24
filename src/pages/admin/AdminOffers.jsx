import { useState } from "react";
import {
  Box, Typography, Paper, Stack, TextField, Button, IconButton,
  MenuItem, Switch, FormControlLabel, Chip,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ImageUploadField from "../../components/ImageUploadField";
import { useOffers } from "../../context/OffersContext";
import { useProducts } from "../../context/ProductContext";
import { brand } from "../../theme/theme";

const BLANK = { eyebrow: "", title: "", subtitle: "", cta: "Shop now", category: "all", image: null, dark: false, badge: "" };

export default function AdminOffers() {
  const { offers, addOffer, editOffer, deleteOffer } = useOffers();
  const { products } = useProducts();
  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];

  const [form, setForm] = useState(BLANK);
  const [editingId, setEditingId] = useState(null);

  function startEdit(offer) {
    setEditingId(offer.id);
    setForm({ eyebrow: offer.eyebrow, title: offer.title, subtitle: offer.subtitle, cta: offer.cta, category: offer.category, image: offer.image, dark: offer.dark, badge: offer.badge || "" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(BLANK);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) {
      editOffer(editingId, form);
    } else {
      addOffer(form);
    }
    resetForm();
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1 }}>Home page offer banners</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        These appear as the two promo cards under the hero on the home page.
      </Typography>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={4} alignItems="flex-start">
        <Paper elevation={0} component="form" onSubmit={handleSubmit} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, p: 4, flex: 1, width: "100%" }}>
          <Typography variant="subtitle1" sx={{ mb: 2 }}>{editingId ? "Edit banner" : "Add a banner"}</Typography>
          <TextField fullWidth label="Eyebrow tag" placeholder="e.g. Limited time" value={form.eyebrow} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth multiline rows={2} label="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} sx={{ mb: 2 }} />
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <TextField fullWidth label="Button text" value={form.cta} onChange={(e) => setForm({ ...form, cta: e.target.value })} />
            <TextField select fullWidth label="Links to category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <MenuItem key={c} value={c}>{c === "all" ? "All products" : c}</MenuItem>)}
            </TextField>
          </Stack>
          <TextField
            fullWidth
            label="Discount stamp text (optional)"
            placeholder="e.g. UP TO 50% OFF"
            value={form.badge}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            helperText="Shows as a rotated circular stamp on the banner, like the sample offer banner."
            sx={{ mb: 2 }}
          />
          <ImageUploadField label="Banner background image (optional)" value={form.image} onChange={(img) => setForm({ ...form, image: img })} height={120} />
          <FormControlLabel
            control={<Switch checked={form.dark} onChange={(e) => setForm({ ...form, dark: e.target.checked })} />}
            label="Use dark styling"
            sx={{ mb: 2 }}
          />
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}>
              {editingId ? "Save changes" : "Add banner"}
            </Button>
            {editingId && <Button onClick={resetForm} sx={{ color: brand.inkSoft }}>Cancel</Button>}
          </Stack>
        </Paper>

        <Stack spacing={2} sx={{ flex: 1, width: "100%" }}>
          <Typography variant="subtitle1">Current banners ({offers.length})</Typography>
          {offers.map((o) => (
            <Paper key={o.id} elevation={0} sx={{ p: 2, border: `1px solid ${brand.line}`, borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Chip label={o.category === "all" ? "All products" : o.category} size="small" sx={{ mb: 1, bgcolor: brand.surface }} />
                  <Typography sx={{ fontWeight: 700 }}>{o.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{o.subtitle}</Typography>
                </Box>
                <Stack direction="row">
                  <IconButton size="small" onClick={() => startEdit(o)}><EditOutlinedIcon fontSize="small" /></IconButton>
                  <IconButton size="small" onClick={() => deleteOffer(o.id)}><DeleteOutlineIcon fontSize="small" /></IconButton>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
