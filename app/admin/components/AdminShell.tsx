"use client";

import { useEffect, useState, useCallback } from "react";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Fab,
  Grid,
  IconButton,
  Snackbar,
  Alert,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
  CssBaseline,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LogoutIcon from "@mui/icons-material/Logout";

import { configureAmplify } from "@/lib/amplify";
import { loadItems, saveItems, uploadItemImage } from "@/lib/admin-storage";
import type { Item } from "@/lib/items";
import ItemForm from "./ItemForm";

configureAmplify();

const theme = createTheme({
  palette: {
    primary: { main: "#476a6f" },
    secondary: { main: "#519e8a" },
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { minHeight: 48 } },
    },
    MuiIconButton: {
      styleOverrides: { root: { padding: 12 } },
    },
  },
});

type Snack = { message: string; severity: "success" | "error" };

function ItemManager({ signOut }: { signOut?: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Item | null>(null);
  const [snack, setSnack] = useState<Snack | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadItems();
      setItems(data);
    } catch {
      setSnack({ message: "Failed to load items from S3", severity: "error" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (item: Item) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleSave = async (
    item: Item,
    newImageFiles: File[]
  ) => {
    setSaving(true);
    try {
      // Upload any new image files first
      const uploadedUrls = await Promise.all(
        newImageFiles.map((f) => uploadItemImage(item.id, f))
      );
      const finalItem: Item = {
        ...item,
        images: [...item.images, ...uploadedUrls],
      };

      const updated = editingItem
        ? items.map((i) => (i.id === finalItem.id ? finalItem : i))
        : [...items, finalItem];

      await saveItems(updated);
      setItems(updated);
      setFormOpen(false);
      setSnack({
        message: editingItem ? "Item updated" : "Item added",
        severity: "success",
      });
    } catch {
      setSnack({ message: "Failed to save — check S3 permissions", severity: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const updated = items.filter((i) => i.id !== deleteTarget.id);
      await saveItems(updated);
      setItems(updated);
      setSnack({ message: "Item deleted", severity: "success" });
    } catch {
      setSnack({ message: "Failed to delete item", severity: "error" });
    } finally {
      setSaving(false);
      setDeleteTarget(null);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100" }}>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            John Fowler CMS
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={signOut}
            sx={{ minHeight: 44 }}
          >
            Sign out
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress size={48} />
          </Box>
        ) : items.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No items yet
            </Typography>
            <Typography color="text.secondary">
              Tap the + button to add your first item.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {items.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <CardMedia
                    component="img"
                    height={180}
                    image={item.images[0] || "https://placehold.co/600x450/c8b89a/796554?text=No+Image"}
                    alt={item.name}
                    sx={{ objectFit: "cover" }}
                  />
                  <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.3 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {item.category}
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {item.sold ? (
                        <Chip label="Sold" color="error" size="small" />
                      ) : item.price !== null ? (
                        <Chip
                          label={`NZ$${item.price.toLocaleString("en-NZ")}`}
                          color="success"
                          size="small"
                        />
                      ) : (
                        <Chip label="POA" size="small" />
                      )}
                      {item.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "flex-end", pt: 0 }}>
                    <IconButton
                      aria-label="edit"
                      color="primary"
                      onClick={() => handleOpenEdit(item)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      aria-label="delete"
                      color="error"
                      onClick={() => setDeleteTarget(item)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* Add button */}
      <Fab
        color="primary"
        aria-label="add item"
        onClick={handleOpenAdd}
        sx={{ position: "fixed", bottom: 24, right: 24 }}
      >
        <AddIcon />
      </Fab>

      {/* Add / Edit form */}
      <ItemForm
        open={formOpen}
        item={editingItem}
        saving={saving}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
      />

      {/* Delete confirmation */}
      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Delete item?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} disabled={saving}>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={saving}
          >
            {saving ? "Deleting…" : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications */}
      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack?.severity}
          onClose={() => setSnack(null)}
          sx={{ width: "100%" }}
        >
          {snack?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default function AdminShell() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Authenticator hideSignUp>
        {({ signOut }) => <ItemManager signOut={signOut} />}
      </Authenticator>
    </ThemeProvider>
  );
}
