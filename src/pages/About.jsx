import { Container, Typography, Grid, Box, Paper } from "@mui/material";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ProductImage from "../components/ProductImage";
import { brand } from "../theme/theme";
import aboutFounder from "../assets/about-founder.png";

// "Who Nuvira is for" — equal-size icon grid, matching the reference layout.
const PERFECT_FOR = [
  { icon: SpaOutlinedIcon, title: "Clean beauty seekers", text: "You want formulas free of parabens, sulphates and harsh fillers." },
  { icon: VerifiedUserOutlinedIcon, title: "Sensitive skin", text: "Every product is dermatologist patch-tested before it ships." },
  { icon: ScienceOutlinedIcon, title: "Ingredient-curious", text: "You like knowing exactly what's in your routine, and why." },
  { icon: Diversity3OutlinedIcon, title: "Every skin tone", text: "Shade ranges built and tested on real Indian skin tones." },
  { icon: LocalShippingOutlinedIcon, title: "Busy schedules", text: "Fast, trackable delivery straight to your door, pan-India." },
  { icon: FavoriteBorderOutlinedIcon, title: "Cruelty-free by default", text: "Vegan, cruelty-free — never tested on animals, anywhere." },
];

export default function About() {
  return (
    <Box>
      {/* Intro — circular photo + story, matching the reference hero layout */}
      <Box sx={{ bgcolor: brand.surface, py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  width: { xs: 220, sm: 280, md: 320 },
                  height: { xs: 220, sm: 280, md: 320 },
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: `6px solid #fff`,
                  boxShadow: "0 16px 40px rgba(36,18,32,0.16)",
                  mx: { xs: "auto", md: 0 },
                }}
              >
                <ProductImage src={aboutFounder} alt="Nuvira studio" height="100%" />
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Our story
              </Typography>
              <Typography variant="h3" sx={{ mt: 1, mb: 2, fontSize: { xs: "2rem", md: "2.6rem" } }}>
                Beauty that tells the truth about your skin.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520 }}>
                Nuvira started in 2021 with a simple frustration: most foundation shade ranges stopped short of matching real Indian skin tones. We fixed that first, then built the rest of the line around the same standard.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* "This is perfect for" — equal-size 6-box grid, matching the Chloe Arden reference */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box sx={{ textAlign: "center", maxWidth: 620, mx: "auto", mb: 5 }}>
          <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Is Nuvira right for you?
          </Typography>
          <Typography variant="h4" sx={{ mt: 1, mb: 1.5 }}>Nuvira is a good fit if you're...</Typography>
          <Typography variant="body1" color="text.secondary">
            Whether you're just starting your clean-beauty journey or already deep into ingredient labels — here's who we built this for.
          </Typography>
        </Box>

        <Grid container spacing={3} alignItems="stretch">
          {PERFECT_FOR.map((item, i) => {
            const Icon = item.icon;
            return (
              <Grid item xs={12} sm={6} md={4} key={i} sx={{ display: "flex" }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3.5,
                    width: "100%",
                    minHeight: 190,
                    display: "flex",
                    flexDirection: "column",
                    border: `1px solid ${brand.line}`,
                    borderRadius: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 46, height: 46, borderRadius: "50%", bgcolor: brand.surface,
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

      {/* Promise / how we work — equal-size cards */}
      <Box sx={{ bgcolor: brand.surface, py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6} sx={{ display: "flex" }}>
              <Paper elevation={0} sx={{ p: 4, width: "100%", border: `1px solid ${brand.line}`, borderRadius: 2, bgcolor: "#fff" }}>
                <Typography variant="h6" sx={{ mb: 1.5 }}>What we promise</Typography>
                {["Vegan, cruelty-free formulas", "Dermatologist patch-tested", "No parabens or sulphates"].map((t) => (
                  <Typography key={t} color="text.secondary" sx={{ mb: 1 }}>— {t}</Typography>
                ))}
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: "flex" }}>
              <Paper elevation={0} sx={{ p: 4, width: "100%", border: `1px solid ${brand.line}`, borderRadius: 2, bgcolor: "#fff" }}>
                <Typography variant="h6" sx={{ mb: 1.5 }}>How we work</Typography>
                {["Small batches, tested on 40+ skin tones", "Ingredients sourced and disclosed in full", "Direct-to-door, no middlemen"].map((t) => (
                  <Typography key={t} color="text.secondary" sx={{ mb: 1 }}>— {t}</Typography>
                ))}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
