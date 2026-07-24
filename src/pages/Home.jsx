import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Box, Container, Grid, Typography, Button, Stack, Paper } from "@mui/material";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import OfferBanner from "../components/OfferBanner";
import { useProducts } from "../context/ProductContext";
import { useOffers } from "../context/OffersContext";
import { brand } from "../theme/theme";

const TRUST_STRIP = [
  { icon: LocalShippingOutlinedIcon, label: "Free shipping" },
  { icon: SupportAgentOutlinedIcon, label: "24/7 customer service" },
  { icon: AutorenewOutlinedIcon, label: "Free exchanges" },
];

const WHY_CHOOSE_US = [
  { icon: SpaOutlinedIcon, title: "Vegan & cruelty-free", text: "Every formula is plant-based and never tested on animals, anywhere we sell." },
  { icon: VerifiedUserOutlinedIcon, title: "Dermatologist tested", text: "Clinically patch-tested for sensitivity before anything ships." },
  { icon: LocalShippingOutlinedIcon, title: "Free shipping over ₹999", text: "Fast, trackable delivery across India — no minimum surprises." },
  { icon: SupportAgentOutlinedIcon, title: "Real human support", text: "Questions about a shade or ingredient? We reply within a day." },
];

export default function Home() {
  const { products } = useProducts();
  const { offers } = useOffers();
  const navigate = useNavigate();
  const featured = products.slice(0, 4);
  const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean)));

  return (
    <>
      {/* HERO — dark split layout matching the "10-Day Lashes" reference */}
      <Box sx={{ bgcolor: brand.ink }}>
        <Grid container alignItems="stretch">
          {/* Photo panel — stretches to match the text panel's height via the same plain pattern the text panel uses */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: "relative", height: "100%", minHeight: { xs: 280, md: 420 } }}>
              <ProductImage src={null} alt="Nuvira model" height="100%" />
              {/* circular guarantee stamp, overlapping the photo like the reference */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 16, md: 28 },
                  bottom: { xs: 16, md: 28 },
                  width: { xs: 84, md: 106 },
                  height: { xs: 84, md: 106 },
                  borderRadius: "50%",
                  bgcolor: brand.ink,
                  border: `2px solid ${brand.gold}`,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
                  p: 1,
                }}
              >
                <Typography sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: { xs: "0.62rem", md: "0.72rem" }, lineHeight: 1.25, letterSpacing: "0.03em" }}>
                  100%
                  <br />
                  SATISFACTION
                  <br />
                  GUARANTEE
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Text panel */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                px: { xs: 4, md: 8 },
                py: { xs: 6, md: 0 },
              }}
            >
              <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase", color: brand.gold }}>
                Clean beauty, made radiant
              </Typography>
              <Typography variant="h1" sx={{ color: "#fff", fontSize: { xs: "2.2rem", md: "3.2rem" }, lineHeight: 1.08, my: 2 }}>
                Skin-true color.{" "}
                <Box component="em" sx={{ fontStyle: "italic", color: brand.rose }}>Nuvira</Box> radiance.
              </Typography>
              <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.75)", maxWidth: 440, mb: 3 }}>
                Dermatologist-tested skincare, makeup and hair care, formulated for Indian skin tones and climates — delivered straight to your door.
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={1.5}>
                <Button
                  component={RouterLink}
                  to="/products"
                  variant="contained"
                  sx={{ bgcolor: brand.roseDeep, "&:hover": { bgcolor: brand.rose } }}
                >
                  Shop all products
                </Button>
                <Button component={RouterLink} to="/about" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.4)", color: "#fff" }}>
                  Our story
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        {/* Rose trust strip below hero */}
        <Box sx={{ bgcolor: brand.roseDeep }}>
          <Container maxWidth="lg">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-around"
              alignItems="center"
              spacing={{ xs: 1.5, sm: 2 }}
              sx={{ py: 2.5 }}
            >
              {TRUST_STRIP.map(({ icon: Icon, label }) => (
                <Stack key={label} direction="row" spacing={1} alignItems="center">
                  <Icon sx={{ color: "#fff", fontSize: 20 }} />
                  <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.02em" }}>
                    {label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Container>
        </Box>
      </Box>

      {/* OFFERS BANNERS — managed from the admin "Offers" tab */}
      {offers.length > 0 && (
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Grid container spacing={3} alignItems="stretch">
            {offers.map((o) => (
              <Grid item xs={12} md={12 / Math.min(offers.length, 2)} key={o.id}>
                <OfferBanner
                  eyebrow={o.eyebrow}
                  title={o.title}
                  subtitle={o.subtitle}
                  cta={o.cta}
                  to={o.category && o.category !== "all" ? `/products?category=${encodeURIComponent(o.category)}` : "/products"}
                  dark={o.dark}
                  image={o.image}
                  badge={o.badge}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* SHOP BY BRAND */}
      {brands.length > 0 && (
        <Box sx={{ py: 6, borderTop: `1px solid ${brand.line}`, borderBottom: `1px solid ${brand.line}` }}>
          <Container maxWidth="lg">
            <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: brand.roseDeep }}>
              Curated brands
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, mb: 3 }}>Shop by brand</Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={2}>
              {brands.map((b) => (
                <Paper
                  key={b}
                  elevation={0}
                  onClick={() => navigate(`/products?brand=${encodeURIComponent(b)}`)}
                  sx={{
                    px: 3, py: 1.5, border: `1px solid ${brand.line}`, borderRadius: 10, cursor: "pointer",
                    fontWeight: 700, color: brand.inkSoft, transition: "all 0.2s ease",
                    "&:hover": { bgcolor: brand.ink, color: "#fff", borderColor: brand.ink },
                  }}
                >
                  {b}
                </Paper>
              ))}
            </Stack>
          </Container>
        </Box>
      )}

      {/* WHY CHOOSE US */}
      <Box sx={{ bgcolor: brand.surface, py: 7 }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4 }}>
            <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: brand.roseDeep }}>
              Why choose Nuvira
            </Typography>
            <Typography variant="h4" sx={{ mt: 1 }}>Built around your skin, not the average</Typography>
          </Box>
          <Grid container spacing={3} alignItems="stretch">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = item.icon;
              return (
                <Grid item xs={12} sm={6} md={3} key={i} sx={{ display: "flex" }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      width: "100%",
                      minHeight: 200,
                      display: "flex",
                      flexDirection: "column",
                      border: `1px solid ${brand.line}`,
                      borderRadius: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 46, height: 46, borderRadius: "50%", bgcolor: brand.paper,
                        display: "flex", alignItems: "center", justifyContent: "center", mb: 2, flexShrink: 0,
                      }}
                    >
                      <Icon sx={{ color: brand.roseDeep, fontSize: 24 }} />
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700, mb: 0.75, minHeight: "2.6em",
                        display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* BESTSELLERS */}
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-end" sx={{ mb: 4 }} flexWrap="wrap" rowGap={1}>
          <Box>
            <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: brand.roseDeep }}>
              Loved by thousands
            </Typography>
            <Typography variant="h4" sx={{ mt: 1 }}>Bestsellers</Typography>
          </Box>
          <Button component={RouterLink} to="/products" sx={{ fontWeight: 700, borderBottom: `1px solid ${brand.ink}`, borderRadius: 0, color: brand.ink }}>
            View all →
          </Button>
        </Stack>
        <Grid container spacing={3} alignItems="stretch">
          {featured.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
