import { Box, Typography, Button, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import { brand } from "../theme/theme";

export default function OfferBanner({ eyebrow, title, subtitle, cta, to, dark, image, badge }) {
  const textColor = dark || image ? "#fff" : brand.ink;
  const subColor = dark || image ? "rgba(255,255,255,0.82)" : brand.inkSoft;

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: 3,
        p: { xs: 3.5, md: 4.5 },
        height: "100%",
        minHeight: 210,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 2,
        overflow: "hidden",
        background: image
          ? `linear-gradient(120deg, rgba(20,10,16,0.7), rgba(20,10,16,0.25)), url(${image}) center/cover`
          : dark
          ? `linear-gradient(135deg, ${brand.ink} 0%, #3a2130 100%)`
          : `linear-gradient(135deg, ${brand.surface} 0%, #fbe4ea 100%)`,
        color: textColor,
        border: dark || image ? "none" : `1px solid ${brand.line}`,
      }}
    >
      {/* decorative radiance ring, consistent with the rest of the site */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          right: -60,
          top: -60,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: `conic-gradient(from 0deg, ${brand.rose}, ${brand.gold}, ${brand.rose})`,
          opacity: dark || image ? 0.35 : 0.22,
          filter: "blur(26px)",
          pointerEvents: "none",
        }}
      />

      {badge && (
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: { xs: 14, md: 20 },
            right: { xs: 14, md: 20 },
            zIndex: 2,
            width: { xs: 66, md: 78 },
            height: { xs: 66, md: 78 },
            borderRadius: "50%",
            bgcolor: brand.roseDeep,
            border: `2px solid ${brand.gold}`,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            transform: "rotate(-12deg)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            p: 0.75,
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: { xs: "0.62rem", md: "0.7rem" }, lineHeight: 1.15, letterSpacing: "0.01em" }}>
            {badge}
          </Typography>
        </Box>
      )}

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
          <LocalOfferOutlinedIcon sx={{ fontSize: 18, color: brand.gold }} />
          <Typography
            variant="caption"
            sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: brand.gold, fontWeight: 600 }}
          >
            {eyebrow}
          </Typography>
        </Stack>
        <Typography variant="h4" sx={{ fontSize: { xs: "1.5rem", md: "1.8rem" }, mb: 1, maxWidth: 380, color: textColor }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ maxWidth: 340, color: subColor }}>
          {subtitle}
        </Typography>
      </Box>

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Button
          component={RouterLink}
          to={to || "/products"}
          endIcon={<ArrowForwardIcon fontSize="small" />}
          variant="contained"
          size="medium"
          sx={{
            bgcolor: dark || image ? "#fff" : brand.ink,
            color: dark || image ? brand.ink : "#fff",
            fontWeight: 700,
            "&:hover": { bgcolor: brand.gold, color: "#fff" },
          }}
        >
          {cta || "Shop now"}
        </Button>
      </Box>
    </Box>
  );
}
