import { Box } from "@mui/material";
import ImageIcon from "@mui/icons-material/ImageOutlined";
import { brand } from "../theme/theme";

export default function ProductImage({ src, alt, height = 190 }) {
  if (src) {
    return (
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ width: "100%", height, objectFit: "cover", display: "block" }}
      />
    );
  }
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.5,
        color: brand.roseDeep,
        background: brand.surface,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          margin: "auto",
          width: "60%",
          height: "60%",
          borderRadius: "50%",
          background: `conic-gradient(from 0deg, ${brand.rose}, ${brand.gold}, ${brand.rose})`,
          opacity: 0.18,
          filter: "blur(16px)",
          animation: "nuv-spin 16s linear infinite",
          "@keyframes nuv-spin": { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        }}
      />
      <ImageIcon sx={{ fontSize: height > 300 ? 34 : 22, zIndex: 1 }} />
      <Box
        component="span"
        sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.06em", textTransform: "uppercase", zIndex: 1 }}
      >
        Add image
      </Box>
    </Box>
  );
}
