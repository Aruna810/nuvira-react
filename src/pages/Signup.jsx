import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { brand } from "../theme/theme";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const result = await signup(form.name, form.email, form.password, form.confirm);
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    navigate("/");
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8, display: "flex", justifyContent: "center" }}>
      <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 3, p: 5, width: "100%", maxWidth: 420 }}>
        <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>Join Nuvira</Typography>
        <Typography variant="h4" sx={{ mt: 1, mb: 3, fontSize: "1.7rem" }}>Create your account</Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="email" label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="Password" helperText="At least 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="Confirm password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} sx={{ mb: 2 }} />
          {error && <Typography color="error" variant="body2" sx={{ mb: 2 }}>{error}</Typography>}
          <Button type="submit" fullWidth variant="contained" disabled={submitting} sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep }, py: 1.3 }}>
            {submitting ? "Creating account…" : "Create account"}
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mt: 3 }}>
          Already have an account?{" "}
          <Box component={RouterLink} to="/login" sx={{ color: brand.roseDeep, fontWeight: 700, textDecoration: "none" }}>Log in</Box>
        </Typography>
      </Paper>
    </Container>
  );
}
