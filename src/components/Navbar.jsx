import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar, Toolbar, Container, Box, Stack, Button, IconButton, Badge,
  Drawer, List, ListItemButton, ListItemText, Typography, Divider,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import { brand } from "../theme/theme";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartCount, wishlist } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {/* Top promo strip, matching the "10-Day Lashes" reference */}
      <Box
        sx={{
          bgcolor: brand.roseDeep,
          color: "#fff",
          textAlign: "center",
          py: 0.75,
          px: 2,
        }}
      >
        <Typography
          variant="caption"
          sx={{ fontWeight: 700, letterSpacing: "0.04em", fontSize: { xs: "0.68rem", md: "0.75rem" } }}
        >
          FREE SHIPPING ON ORDERS ₹999+ &nbsp;·&nbsp; FREE EXCHANGES
        </Typography>
      </Box>
      <AppBar position="sticky" color="transparent" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 76 }}>
          <Typography
            component={Link}
            to="/"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "1.4rem",
              color: brand.ink,
              textDecoration: "none",
              mr: 4,
            }}
          >
            NU<Box component="span" sx={{ color: brand.roseDeep }}>VIRA</Box>
          </Typography>

          <Stack direction="row" spacing={4} sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {NAV_LINKS.map((l) => (
              <Button
                key={l.to}
                component={Link}
                to={l.to}
                sx={{
                  color: location.pathname === l.to ? brand.ink : brand.inkSoft,
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  borderBottom: location.pathname === l.to ? `2px solid ${brand.roseDeep}` : "2px solid transparent",
                  borderRadius: 0,
                  px: 0.5,
                }}
              >
                {l.label}
              </Button>
            ))}
          </Stack>

          <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton onClick={() => navigate("/wishlist")} aria-label="Wishlist">
              <Badge badgeContent={wishlist.length} color="primary">
                <FavoriteBorderIcon sx={{ color: brand.ink }} />
              </Badge>
            </IconButton>
            <IconButton onClick={() => navigate("/cart")} aria-label="Cart">
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingBagOutlinedIcon sx={{ color: brand.ink }} />
              </Badge>
            </IconButton>

            {user ? (
              <Button
                onClick={logout}
                startIcon={<PersonOutlineIcon />}
                sx={{ display: { xs: "none", sm: "flex" }, bgcolor: brand.surface, color: brand.ink, borderRadius: 10, fontSize: "0.8rem" }}
              >
                {user.name.split(" ")[0]}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => navigate("/login")}
                sx={{ display: { xs: "none", sm: "flex" }, bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep } }}
              >
                Login
              </Button>
            )}

            <IconButton onClick={() => setMenuOpen(true)} sx={{ display: { md: "none" } }} aria-label="Menu">
              <MenuIcon sx={{ color: brand.ink }} />
            </IconButton>
          </Stack>
        </Toolbar>
        <Box sx={{ textAlign: "right", pb: 0.75, display: { xs: "none", md: "block" } }}>
          <Typography
            component={Link}
            to="/admin/login"
            variant="caption"
            sx={{ color: brand.inkSoft, textDecoration: "underline", "&:hover": { color: brand.roseDeep } }}
          >
            Admin portal
          </Typography>
        </Box>
      </Container>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 260 }} role="presentation" onClick={() => setMenuOpen(false)}>
          <List>
            {NAV_LINKS.map((l) => (
              <ListItemButton key={l.to} component={Link} to={l.to}>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
            <Divider sx={{ my: 1 }} />
            <ListItemButton component={Link} to="/wishlist">
              <ListItemText primary={`Wishlist (${wishlist.length})`} />
            </ListItemButton>
            <ListItemButton component={Link} to="/cart">
              <ListItemText primary={`Cart (${cartCount})`} />
            </ListItemButton>
            {user ? (
              <ListItemButton onClick={logout}>
                <ListItemText primary="Log out" />
              </ListItemButton>
            ) : (
              <ListItemButton component={Link} to="/login">
                <ListItemText primary="Login" />
              </ListItemButton>
            )}
            <Divider sx={{ my: 1 }} />
            <ListItemButton component={Link} to="/admin/login">
              <ListItemText primary="Admin portal" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </AppBar>
    </>
  );
}
