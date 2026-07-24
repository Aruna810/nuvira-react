import { useState } from "react";
import { Container, Grid, Typography, TextField, Button, Box, Stack, Paper } from "@mui/material";
import PlaceIcon from "@mui/icons-material/PlaceOutlined";
import PhoneIcon from "@mui/icons-material/PhoneOutlined";
import MailIcon from "@mui/icons-material/MailOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTimeOutlined";
import { brand } from "../theme/theme";

const CONTACT_ITEMS = [
  { icon: PlaceIcon, label: "Visit the store", value: "15 Usman Road, T Nagar, Chennai, Tamil Nadu 600017" },
  { icon: PhoneIcon, label: "Call us", value: "+91 98765 43210" },
  { icon: MailIcon, label: "Email us", value: "support@nuvira.com" },
  { icon: AccessTimeIcon, label: "Store hours", value: "Mon–Sat, 10:00 AM – 8:30 PM" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <Container maxWidth="lg" sx={{ py: 7 }}>
      <Box sx={{ mb: 5 }}>
        <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>Get in touch</Typography>
        <Typography variant="h3" sx={{ mt: 1, fontSize: { xs: "2rem", md: "2.4rem" } }}>We read every message.</Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 6 }}>
        {CONTACT_ITEMS.map((c) => {
          const Icon = c.icon;
          return (
            <Grid item xs={12} sm={6} md={3} key={c.label} sx={{ display: "flex" }}>
              <Paper elevation={0} sx={{ p: 2.5, width: "100%", border: `1px solid ${brand.line}`, borderRadius: 2, display: "flex", flexDirection: "column", gap: 1 }}>
                <Box sx={{ width: 38, height: 38, borderRadius: "50%", bgcolor: brand.surface, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon sx={{ fontSize: 19, color: brand.roseDeep }} />
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600 }}>{c.label}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>{c.value}</Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={5}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 2 }}>Send us a message</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, p: 4 }}>
            <TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} sx={{ mb: 2 }} />
            <TextField fullWidth type="email" label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} sx={{ mb: 2 }} />
            <TextField fullWidth multiline rows={4} label="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} sx={{ mb: 2 }} />
            {sent && <Typography sx={{ color: "#3B7A45", mb: 2 }}>Message sent — we'll reply within 24 hours.</Typography>}
            <Button type="submit" fullWidth variant="contained" sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep }, py: 1.3 }}>
              Send message
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 2 }}>Find us</Typography>
          <Box sx={{ borderRadius: 2, overflow: "hidden", border: `1px solid ${brand.line}`, height: { xs: 260, md: "calc(100% - 40px)" } }}>
            <Box
              component="iframe"
              title="Nuvira store location — T Nagar, Chennai"
              src="https://maps.google.com/maps?q=T+Nagar,+Chennai,+Tamil+Nadu&z=15&output=embed"
              sx={{ width: "100%", height: "100%", border: 0, minHeight: 260 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
