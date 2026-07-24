import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { brand } from "../../theme/theme";

export default function AdminLogin() {
  const { adminLogin, ADMIN_EMAIL } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const result = await adminLogin(form.email, form.password);
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    navigate("/admin");
  }

  return (
    <Container maxWidth="sm" sx={{ py: 10, display: "flex", justifyContent: "center" }}>
      <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 3, p: 5, width: "100%", maxWidth: 420 }}>
        <Typography variant="caption" sx={{ color: brand.gold, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
          Staff access
        </Typography>
        <Typography variant="h4" sx={{ mt: 1, mb: 1, fontSize: "1.7rem" }}>Admin login</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Demo credentials — {ADMIN_EMAIL} / admin123
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth type="email" label="Admin email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} sx={{ mb: 2 }} />
          {error && <Typography color="error" variant="body2" sx={{ mb: 2 }}>{error}</Typography>}
          <Button type="submit" fullWidth variant="contained" disabled={submitting} sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep }, py: 1.3 }}>
            {submitting ? "Logging in…" : "Log in to dashboard"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
