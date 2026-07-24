import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box, InputAdornment, IconButton } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useAuth } from "../context/AuthContext";
import { brand } from "../theme/theme";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [isAdminEmail, setIsAdminEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const result = await login(form.email, form.password);
    setSubmitting(false);
    if (!result.ok) { setError(result.error); setIsAdminEmail(!!result.isAdminEmail); return; }
    navigate("/");
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8, display: "flex", justifyContent: "center" }}>
      <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 3, p: 5, width: "100%", maxWidth: 420 }}>
        <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>Welcome back</Typography>
        <Typography variant="h4" sx={{ mt: 1, mb: 3, fontSize: "1.7rem" }}>Log in to Nuvira</Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth type="email" label="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={{ mb: 2 }}
            InputProps={{ startAdornment: <InputAdornment position="start"><MailOutlineIcon fontSize="small" /></InputAdornment> }}
          />
          <TextField
            fullWidth type={showPw ? "text" : "password"} label="Password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            sx={{ mb: 1 }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPw((s) => !s)}>{showPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}</IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Button component={RouterLink} to="/forgot-password" size="small" sx={{ color: brand.roseDeep, fontWeight: 700, mb: 2, px: 0 }}>
            Forgot password?
          </Button>
          {error && <Typography color="error" variant="body2" sx={{ mb: 1 }}>{error}</Typography>}
          {isAdminEmail && (
            <Button component={RouterLink} to="/admin/login" size="small" sx={{ color: brand.roseDeep, fontWeight: 700, mb: 1, px: 0 }}>
              Go to admin portal →
            </Button>
          )}
          <Button type="submit" fullWidth variant="contained" disabled={submitting} sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep }, py: 1.3, mt: 1 }}>
            {submitting ? "Logging in…" : "Log in"}
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mt: 3 }}>
          New to Nuvira?{" "}
          <Box component={RouterLink} to="/signup" sx={{ color: brand.roseDeep, fontWeight: 700, textDecoration: "none" }}>Create an account</Box>
        </Typography>
      </Paper>
    </Container>
  );
}
