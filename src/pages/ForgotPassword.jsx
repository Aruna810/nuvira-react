import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { brand } from "../theme/theme";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSent(true);
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8, display: "flex", justifyContent: "center" }}>
      <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 3, p: 5, width: "100%", maxWidth: 420 }}>
        <Typography variant="caption" sx={{ color: brand.roseDeep, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>Reset your password</Typography>
        <Typography variant="h4" sx={{ mt: 1, mb: 3, fontSize: "1.7rem" }}>Forgot password</Typography>

        {!sent ? (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter the email on your account and we'll send a link to reset your password.
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField fullWidth type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 3 }} />
              <Button type="submit" fullWidth variant="contained" sx={{ bgcolor: brand.ink, "&:hover": { bgcolor: brand.roseDeep }, py: 1.3 }}>
                Send reset link
              </Button>
            </Box>
          </>
        ) : (
          <Typography sx={{ color: "#3B7A45", mb: 2 }}>
            If an account exists for {email}, a reset link is on its way.
          </Typography>
        )}

        <Button component={RouterLink} to="/login" startIcon={<ChevronLeftIcon />} sx={{ mt: 2, color: brand.inkSoft }}>
          Back to login
        </Button>
      </Paper>
    </Container>
  );
}
