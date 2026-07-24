import { useEffect, useState } from "react";
import {
  Box, Typography, Table, TableHead, TableRow, TableCell, TableBody,
  Select, MenuItem, Paper, CircularProgress,
} from "@mui/material";
import { useCart } from "../../context/CartContext";
import { api } from "../../api/client";
import { brand } from "../../theme/theme";

const STATUS_OPTIONS = ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"];

// Normalizes the two possible order shapes (API vs. local-fallback) into one
// flat shape the table can render without branching everywhere.
function normalizeOrder(o) {
  return {
    id: o.id,
    customerName: o.customer?.name || o.customerName || "Guest",
    customerEmail: o.customer?.email || o.customerEmail || "",
    address: o.customer?.address || o.address || "Not provided",
    items: (o.items || []).map((it) => ({ id: it.id || it.productId, name: it.name, qty: it.qty })),
    total: o.total,
    status: o.status,
  };
}

export default function AdminOrders() {
  const { orders: localOrders, updateOrderStatus: updateLocalStatus } = useCart();
  const [orders, setOrders] = useState(null); // null = still loading
  const [usingApi, setUsingApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api
      .getAllOrders()
      .then((data) => {
        if (cancelled) return;
        setOrders(data.map(normalizeOrder));
        setUsingApi(true);
      })
      .catch((err) => {
        console.warn("Backend not reachable, showing locally recorded orders instead:", err.message);
        if (!cancelled) setOrders(localOrders.map(normalizeOrder));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleStatusChange(orderId, status) {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    if (usingApi) {
      await api.updateOrderStatus(orderId, status);
    } else {
      await updateLocalStatus(orderId, status);
    }
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>Orders</Typography>
      {orders === null ? (
        <CircularProgress size={28} />
      ) : orders.length === 0 ? (
        <Typography color="text.secondary">No orders placed yet.</Typography>
      ) : (
        <Paper elevation={0} sx={{ border: `1px solid ${brand.line}`, borderRadius: 2, overflow: "auto" }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: brand.surface }}>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Items</TableCell>
                <TableCell>Address</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem" }}>{o.id}</TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{o.customerName}</Typography>
                    <Typography variant="caption" color="text.secondary">{o.customerEmail}</Typography>
                  </TableCell>
                  <TableCell>
                    {o.items.map((it) => (
                      <Typography key={it.id} variant="caption" sx={{ display: "block" }}>
                        {it.qty} × {it.name}
                      </Typography>
                    ))}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 180 }}>
                    <Typography variant="caption" color="text.secondary">{o.address}</Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>₹{o.total.toLocaleString("en-IN")}</TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      sx={{ fontSize: "0.8rem" }}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <MenuItem key={s} value={s}>{s}</MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
}
