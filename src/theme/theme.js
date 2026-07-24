import { createTheme } from "@mui/material/styles";

// Nuvira brand tokens
export const brand = {
  ink: "#241220",
  inkSoft: "#5C4750",
  paper: "#FFF8F5",
  surface: "#FDEDF0",
  rose: "#D6336C",
  roseDeep: "#B02655",
  gold: "#CBA135",
  line: "rgba(36,18,32,0.12)",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: brand.roseDeep, light: brand.rose, contrastText: "#fff" },
    secondary: { main: brand.gold },
    background: { default: brand.paper, paper: "#ffffff" },
    text: { primary: brand.ink, secondary: brand.inkSoft },
  },
  typography: {
    fontFamily: "'Work Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h4: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h5: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h6: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    button: { fontWeight: 700, textTransform: "none" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 3, padding: "10px 22px" },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "rgba(255,248,245,0.92)",
          backdropFilter: "blur(10px)",
          boxShadow: "none",
          borderBottom: `1px solid ${brand.line}`,
        },
      },
    },
  },
});

export default theme;
