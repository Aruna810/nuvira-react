import { Link as RouterLink, useLocation, Outlet, useNavigate } from "react-router-dom";
import { Box, Container, Stack, Typography, Button } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { brand } from "../../theme/theme";

const TABS = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/orders", label: "Orders" },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/add-product", label: "Add product" },
  { to: "/admin/offers", label: "Offers" },
  { to: "/admin/reviews", label: "Reviews" },
];

export default function AdminLayout() {
  const location = useLocation();
  const { admin, adminLogout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    adminLogout();
    navigate("/admin/login");
  }

  return (
    <Box sx={{ bgcolor: brand.ink, minHeight: "100vh" }}>
      <Box sx={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
        <Container maxWidth="lg">
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            rowGap={1.5}
            sx={{ minHeight: 76, py: { xs: 1.5, sm: 0 } }}
          >
            <Stack direction="row" alignItems="center" spacing={4} flexWrap="wrap" rowGap={1}>
              <Typography
                component={RouterLink}
                to="/"
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "1.4rem",
                  color: "#fff",
                  textDecoration: "none",
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 0.75,
                  flexShrink: 0,
                }}
              >
                <Box component="span">
                  NU<Box component="span" sx={{ color: brand.gold }}>VIRA</Box>
                </Box>
                <Box
                  component="span"
                  sx={{ color: "rgba(255,255,255,0.55)", fontSize: "0.7rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}
                >
                  ADMIN
                </Box>
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ display: { xs: "none", sm: "flex" } }}>
                {TABS.map((t) => (
                  <Button
                    key={t.to}
                    component={RouterLink}
                    to={t.to}
                    disableRipple
                    sx={{
                      color: location.pathname === t.to ? brand.gold : "rgba(255,255,255,0.7)",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      textTransform: "none",
                      borderRadius: 0,
                      px: 1,
                      minWidth: 0,
                      borderBottom: location.pathname === t.to ? `2px solid ${brand.gold}` : "2px solid transparent",
                      "&:hover": { color: "#fff", bgcolor: "transparent" },
                    }}
                  >
                    {t.label}
                  </Button>
                ))}
              </Stack>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center" flexShrink={0}>
              <Button
                component={RouterLink}
                to="/"
                size="small"
                sx={{ color: brand.gold, fontWeight: 700, display: { xs: "none", sm: "flex" } }}
              >
                ← View storefront
              </Button>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", display: { xs: "none", md: "block" } }}>{admin?.email}</Typography>
              <Button onClick={handleLogout} size="small" sx={{ color: "#fff", border: "1px solid rgba(255,255,255,0.3)" }}>
                Log out
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Box sx={{ bgcolor: brand.paper, minHeight: "calc(100vh - 76px)", borderTopLeftRadius: 16, borderTopRightRadius: 16 }}>
        <Container maxWidth="lg" sx={{ py: 5 }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
