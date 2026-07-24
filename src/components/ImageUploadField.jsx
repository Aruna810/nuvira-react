import { useRef } from "react";
import { Box, Button, Typography, IconButton } from "@mui/material";
import UploadIcon from "@mui/icons-material/CloudUploadOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ProductImage from "./ProductImage";
import { brand } from "../theme/theme";

// Converts an uploaded file to a base64 data URL and hands it back via
// onChange, so it can be stored directly on the product/offer object and
// persisted in localStorage — no backend/file storage needed.
export default function ImageUploadField({ label = "Product image", value, onChange, height = 160 }) {
  const inputRef = useRef(null);

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Please choose an image under 2MB — large images can fill up local storage quickly.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  }

  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>{label}</Typography>
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Box sx={{ width: 120, height, borderRadius: 1, overflow: "hidden", flexShrink: 0, border: `1px solid ${brand.line}`, position: "relative" }}>
          <ProductImage src={value} alt={label} height={height} />
          {value && (
            <IconButton
              size="small"
              onClick={() => onChange(null)}
              sx={{ position: "absolute", top: 4, right: 4, bgcolor: "#fff", "&:hover": { bgcolor: "#fff" } }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={<UploadIcon />}
            onClick={() => inputRef.current?.click()}
            sx={{ borderColor: brand.ink, color: brand.ink }}
          >
            {value ? "Replace image" : "Upload image"}
          </Button>
          <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1, maxWidth: 260 }}>
            JPG or PNG, under 2MB. Stored locally in your browser.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
