import { Link } from "react-router-dom";
import { Box, Container, Grid, Typography, Stack, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import PlaceIcon from "@mui/icons-material/PlaceOutlined";
import PhoneIcon from "@mui/icons-material/PhoneOutlined";
import MailIcon from "@mui/icons-material/MailOutlined";
import { brand } from "../theme/theme";

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: `1px solid ${brand.line}`, pt: 7, pb: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ pb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem" }}>
              NU<Box component="span" sx={{ color: brand.roseDeep }}>VIRA</Box>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 260 }}>
              Premium beauty, skincare & cosmetics — genuine products, delivered to your door.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
              {[FacebookIcon, InstagramIcon, TwitterIcon, YouTubeIcon].map((Icon, i) => (
                <IconButton key={i} size="small" sx={{ bgcolor: brand.surface }}>
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="overline" color="text.secondary">Quick links</Typography>
            <Stack sx={{ mt: 1 }} spacing={0.75}>
              <Typography component={Link} to="/" variant="body2" sx={{ color: brand.ink, textDecoration: "none" }}>Home</Typography>
              <Typography component={Link} to="/products" variant="body2" sx={{ color: brand.ink, textDecoration: "none" }}>Products</Typography>
              <Typography component={Link} to="/about" variant="body2" sx={{ color: brand.ink, textDecoration: "none" }}>About</Typography>
              <Typography component={Link} to="/contact" variant="body2" sx={{ color: brand.ink, textDecoration: "none" }}>Contact</Typography>
            </Stack>
          </Grid>

          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="overline" color="text.secondary">Categories</Typography>
            <Stack sx={{ mt: 1 }} spacing={0.75}>
              <Typography variant="body2" color="text.secondary">Skincare</Typography>
              <Typography variant="body2" color="text.secondary">Makeup</Typography>
              <Typography variant="body2" color="text.secondary">Hair Care</Typography>
              <Typography variant="body2" color="text.secondary">Fragrance</Typography>
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="overline" color="text.secondary">Contact</Typography>
            <Stack sx={{ mt: 1 }} spacing={0.75}>
              <Stack direction="row" spacing={1} alignItems="center"><PlaceIcon fontSize="small" color="disabled" /><Typography variant="body2" color="text.secondary">T Nagar, Chennai</Typography></Stack>
              <Stack direction="row" spacing={1} alignItems="center"><PhoneIcon fontSize="small" color="disabled" /><Typography variant="body2" color="text.secondary">+91 98765 43210</Typography></Stack>
              <Stack direction="row" spacing={1} alignItems="center"><MailIcon fontSize="small" color="disabled" /><Typography variant="body2" color="text.secondary">support@nuvira.com</Typography></Stack>
              <Typography component={Link} to="/admin/login" variant="caption" sx={{ color: brand.inkSoft, textDecoration: "underline", mt: 1 }}>
                Admin login
              </Typography>
            </Stack>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: `1px solid ${brand.line}`, pt: 2, textAlign: "center" }}>
          <Typography variant="caption" color="text.secondary">© 2026 Nuvira Cosmetics. All rights reserved.</Typography>
        </Box>
      </Container>
    </Box>
  );
}
