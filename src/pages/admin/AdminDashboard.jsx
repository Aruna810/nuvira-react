import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Grid, Paper, Typography, Box, Stack, Button, Chip, CircularProgress } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";
import { api } from "../../api/client";
import { brand } from "../../theme/theme";

function normalizeOrder(o) {
  return {
    id: o.id,
    customerName: o.customer?.name || o.customerName || "Guest",
    items: (o.items || []).map((it) => ({ id: it.id || it.productId, name: it.name, qty: it.qty })),
    total: o.total,
    status: o.status,
    date: o.date || o.createdAt || new Date().toISOString(),
  };
}

function buildDailySales(orders) {
  // Group orders by day (last 14 days), summing totals.
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  const totalsByDay = {};
  orders.forEach((o) => {
    const day = (o.date || "").slice(0, 10);
    totalsByDay[day] = (totalsByDay[day] || 0) + o.total;
  });
  return days.map((day) => ({
    day: day.slice(5), // MM-DD
    sales: totalsByDay[day] || 0,
  }));
}

export default function AdminDashboard() {
  const { orders: localOrders } = useCart();
  const { products } = useProducts();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getAllOrders()
      .then((data) => !cancelled && setOrders(data.map(normalizeOrder)))
      .catch((err) => {
        console.warn("Backend not reachable, showing locally recorded orders instead:", err.message);
        if (!cancelled) setOrders(localOrders.map(normalizeOrder));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (orders === null) {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 4 }}>Dashboard</Typography>
        <CircularProgress size={28} />
      </Box>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const stats = [
    { label: "Total orders", value: orders.length },
    { label: "Total revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}` },
    { label: "Products live", value: products.length },
    { label: "Pending orders", value: orders.filter((o) => o.status === "Placed").length },
  ];
  const chartData = buildDailySales(orders);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>Dashboard</Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid item xs={6} md={3} key={s.label}>
            <Paper elevation={0} sx={{ p: 3, border: `1px solid ${brand.line}`, borderRadius: 2 }}>
              <Typography variant="h4" sx={{ fontSize: "1.8rem" }}>{s.value}</Typography>
              <Typography variant="body2" color="text.secondary">{s.label}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper elevation={0} sx={{ p: 3, border: `1px solid ${brand.line}`, borderRadius: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Sales, last 14 days</Typography>
        {orders.length === 0 ? (
          <Typography color="text.secondary">Once orders come in, daily sales will chart here.</Typography>
        ) : (
          <Box sx={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid stroke={brand.line} vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: brand.inkSoft }} />
                <YAxis tick={{ fontSize: 11, fill: brand.inkSoft }} width={50} />
                <Tooltip formatter={(v) => [`₹${v.toLocaleString("en-IN")}`, "Sales"]} />
                <Line type="monotone" dataKey="sales" stroke={brand.roseDeep} strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        )}
      </Paper>

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">Recent orders</Typography>
        <Button component={RouterLink} to="/admin/orders" sx={{ fontWeight: 700, color: brand.ink }}>View all →</Button>
      </Stack>

      {orders.length === 0 ? (
        <Typography color="text.secondary">No orders yet. They'll show up here as customers check out.</Typography>
      ) : (
        <Stack spacing={1.5}>
          {orders.slice(0, 5).map((o) => (
            <Paper key={o.id} elevation={0} sx={{ p: 2, border: `1px solid ${brand.line}`, borderRadius: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
              <Box>
                <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem" }}>{o.id}</Typography>
                <Typography variant="body2" color="text.secondary">{o.customerName} · {o.items.length} item(s)</Typography>
              </Box>
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography sx={{ fontFamily: "'JetBrains Mono', monospace" }}>₹{o.total.toLocaleString("en-IN")}</Typography>
                <Chip label={o.status} size="small" sx={{ bgcolor: brand.surface }} />
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}
