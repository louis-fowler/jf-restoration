"use client";

import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import RefreshIcon from "@mui/icons-material/Refresh";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import type { Item, ItemDimension } from "@/lib/items";
import { resolveImageUrl } from "@/lib/admin-storage";
import { slugify } from "@/lib/slugify";

type ImageEntry =
  | { kind: "existing"; url: string }
  | { kind: "new"; file: File; preview: string };

type FormState = {
  name: string;
  slug: string;
  category: string;
  price: string;
  priceOnApplication: boolean;
  sold: boolean;
  description: string;
  tagInput: string;
  tags: string[];
  dimensions: ItemDimension[];
  images: ImageEntry[];
};

export type SaveImageEntry =
  | { kind: "existing"; url: string }
  | { kind: "new"; file: File };

interface Props {
  open: boolean;
  item: Item | null;
  saving: boolean;
  onClose: () => void;
  onSave: (item: Item, images: SaveImageEntry[]) => Promise<void>;
}

const EMPTY: FormState = {
  name: "",
  slug: "",
  category: "",
  price: "",
  priceOnApplication: false,
  sold: false,
  description: "",
  tagInput: "",
  tags: [],
  dimensions: [],
  images: [],
};

export default function ItemForm({ open, item, saving, onClose, onSave }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  // Maps original S3 URL → presigned URL for display in <img> tags
  const [resolvedSrcs, setResolvedSrcs] = useState<Record<string, string>>({});
  const slugManuallyEdited = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Populate form when dialog opens
  useEffect(() => {
    if (!open) return;
    slugManuallyEdited.current = false;
    setResolvedSrcs({});
    if (item) {
      const images = [...new Set(item.images ?? [])].map((url) => ({ kind: "existing" as const, url }));
      setForm({
        name: item.name,
        slug: item.slug,
        category: item.category,
        price: item.price !== null ? String(item.price) : "",
        priceOnApplication: item.price === null && !item.sold,
        sold: item.sold,
        description: item.description,
        tagInput: "",
        tags: item.tags ?? [],
        dimensions: item.dimensions.map((d) => ({ ...d })),
        images,
      });
      // Resolve presigned URLs for all existing images
      const uniqueImageUrls = [...new Set(item.images ?? [])];
      if (uniqueImageUrls.length) {
        Promise.all(
          uniqueImageUrls.map(async (url) => {
            const resolved = await resolveImageUrl(url);
            return [url, resolved] as const;
          })
        )
          .then((pairs) => setResolvedSrcs(Object.fromEntries(pairs)))
          .catch(() => {});
      }
    } else {
      setForm(EMPTY);
    }
  }, [open, item]);

  // Auto-generate slug from name
  const handleNameChange = (value: string) => {
    setForm((f) => ({
      ...f,
      name: value,
      slug: slugManuallyEdited.current ? f.slug : slugify(value),
    }));
  };

  const handleSlugChange = (value: string) => {
    slugManuallyEdited.current = true;
    setForm((f) => ({ ...f, slug: value }));
  };

  const regenerateSlug = () => {
    slugManuallyEdited.current = false;
    setForm((f) => ({ ...f, slug: slugify(f.name) }));
  };

  // Tags
  const addTag = () => {
    const tag = form.tagInput.trim().toLowerCase();
    if (!tag || form.tags.includes(tag)) {
      setForm((f) => ({ ...f, tagInput: "" }));
      return;
    }
    setForm((f) => ({ ...f, tags: [...f.tags, tag], tagInput: "" }));
  };

  const removeTag = (tag: string) => {
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));
  };

  // Dimensions
  const addDimension = () => {
    setForm((f) => ({
      ...f,
      dimensions: [...f.dimensions, { label: "", value: "" }],
    }));
  };

  const updateDimension = (
    index: number,
    field: "label" | "value",
    value: string
  ) => {
    setForm((f) => {
      const dims = f.dimensions.map((d, i) =>
        i === index ? { ...d, [field]: value } : d
      );
      return { ...f, dimensions: dims };
    });
  };

  const removeDimension = (index: number) => {
    setForm((f) => ({
      ...f,
      dimensions: f.dimensions.filter((_, i) => i !== index),
    }));
  };

  // Images
  const handleImageFiles = (files: FileList | null) => {
    if (!files) return;
    const entries: ImageEntry[] = Array.from(files).map((file) => ({
      kind: "new",
      file,
      preview: URL.createObjectURL(file),
    }));
    setForm((f) => ({ ...f, images: [...f.images, ...entries] }));
  };

  const removeImage = (index: number) => {
    setForm((f) => {
      const entry = f.images[index];
      if (entry.kind === "new") URL.revokeObjectURL(entry.preview);
      return { ...f, images: f.images.filter((_, i) => i !== index) };
    });
  };

  const setMainImage = (index: number) => {
    setForm((f) => {
      const images = [...f.images];
      const [moved] = images.splice(index, 1);
      return { ...f, images: [moved, ...images] };
    });
  };

  const handleSubmit = async () => {
    const id = item?.id ?? crypto.randomUUID();
    const built: Item = {
      id,
      slug: form.slug || slugify(form.name),
      name: form.name.trim(),
      category: form.category.trim(),
      price:
        form.priceOnApplication || form.sold
          ? null
          : form.price
            ? Number(form.price)
            : null,
      sold: form.sold,
      description: form.description.trim(),
      tags: form.tags,
      dimensions: form.dimensions.filter((d) => d.label || d.value),
      images: [], // filled in by AdminShell after upload
      // Preserve existing dateAdded on edit; set on new items only
      ...(item ? { dateAdded: item.dateAdded } : { dateAdded: new Date().toISOString() }),
    };
    const saveEntries: SaveImageEntry[] = form.images.map((e) =>
      e.kind === "existing" ? { kind: "existing", url: e.url } : { kind: "new", file: e.file }
    );
    await onSave(built, saveEntries);
  };

  const isValid = form.name.trim().length > 0;

  return (
    <Dialog open={open} onClose={onClose} fullScreen>
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          bgcolor: "primary.main",
          color: "white",
          py: 1.5,
        }}
      >
        <Typography variant="h6" component="span">
          {item ? "Edit Item" : "Add Item"}
        </Typography>
        <IconButton onClick={onClose} disabled={saving} sx={{ color: "white" }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ px: { xs: 2, sm: 3 }, py: 2 }}>
        <Box sx={{ maxWidth: 720, mx: "auto", display: "flex", flexDirection: "column", gap: 2 }}>

          {/* Basic info */}
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Slug"
            value={form.slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            fullWidth
            helperText="Auto-generated from name - used in the URL"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={regenerateSlug} size="small" title="Regenerate from name">
                      <RefreshIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField
            label="Category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            fullWidth
            placeholder="e.g. Tables, Bookcases, Cabinets"
          />

          <Divider />

          {/* Pricing & status */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Price & Status
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={form.priceOnApplication}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    priceOnApplication: e.target.checked,
                    price: e.target.checked ? "" : f.price,
                  }))
                }
                disabled={form.sold}
              />
            }
            label="Price on Application (POA)"
          />
          <TextField
            label="Price (NZD)"
            type="number"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            disabled={form.priceOnApplication || form.sold}
            fullWidth
            slotProps={{
              htmlInput: { min: 0 },
              input: {
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              },
            }}
          />
          <FormControlLabel
            control={
              <Switch
                checked={form.sold}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    sold: e.target.checked,
                    price: e.target.checked ? "" : f.price,
                    priceOnApplication: e.target.checked ? false : f.priceOnApplication,
                  }))
                }
              />
            }
            label="Mark as Sold"
          />

          <Divider />

          {/* Description */}
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            multiline
            rows={4}
            fullWidth
          />

          <Divider />

          {/* Tags */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Tags
          </Typography>
          <TextField
            label="Add tag"
            value={form.tagInput}
            onChange={(e) => setForm((f) => ({ ...f, tagInput: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addTag();
              }
            }}
            fullWidth
            helperText="Press Enter or comma to add a tag"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <Button onClick={addTag} size="small" disabled={!form.tagInput.trim()}>
                      Add
                    </Button>
                  </InputAdornment>
                ),
              },
            }}
          />
          {form.tags.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {form.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => removeTag(tag)}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          )}

          <Divider />

          {/* Dimensions */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Dimensions
          </Typography>
          {form.dimensions.map((dim, i) => (
            <Grid container key={i} spacing={1} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 5 }}>
                <TextField
                  label="Label"
                  value={dim.label}
                  onChange={(e) => updateDimension(i, "label", e.target.value)}
                  fullWidth
                  size="small"
                  placeholder="e.g. Height"
                />
              </Grid>
              <Grid size={{ xs: 5 }}>
                <TextField
                  label="Value"
                  value={dim.value}
                  onChange={(e) => updateDimension(i, "value", e.target.value)}
                  fullWidth
                  size="small"
                  placeholder="e.g. 1200mm"
                />
              </Grid>
              <Grid size={{ xs: 2 }}>
                <IconButton
                  onClick={() => removeDimension(i)}
                  color="error"
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              </Grid>
            </Grid>
          ))}
          <Button
            startIcon={<AddIcon />}
            onClick={addDimension}
            variant="outlined"
            sx={{ alignSelf: "flex-start" }}
          >
            Add Dimension
          </Button>

          <Divider />

          {/* Images */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Images
          </Typography>
          {form.images.length > 0 && (
            <Typography variant="caption" color="text.secondary">
              First image is the main image. Click the star to promote any image to main.
            </Typography>
          )}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            {form.images.map((entry, i) => {
              const src = entry.kind === "existing"
                ? (resolvedSrcs[entry.url] ?? entry.url)
                : entry.preview;
              const isMain = i === 0;
              const isNew = entry.kind === "new";
              return (
                <Box key={i} sx={{ position: "relative", width: 100, height: 100 }}>
                  <Box
                    component="img"
                    src={src}
                    alt={isNew ? "new upload" : "image"}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: 1,
                      border: "2px solid",
                      borderColor: isMain ? "warning.main" : isNew ? "primary.main" : "divider",
                    }}
                  />
                  {/* Main image star */}
                  <IconButton
                    onClick={() => setMainImage(i)}
                    size="small"
                    title={isMain ? "Main image" : "Set as main image"}
                    sx={{
                      position: "absolute",
                      bottom: 2,
                      left: 2,
                      bgcolor: "rgba(0,0,0,0.55)",
                      color: isMain ? "warning.light" : "rgba(255,255,255,0.7)",
                      p: 0.4,
                      "&:hover": { bgcolor: "rgba(0,0,0,0.75)", color: "warning.light" },
                    }}
                  >
                    {isMain ? <StarIcon sx={{ fontSize: 14 }} /> : <StarBorderIcon sx={{ fontSize: 14 }} />}
                  </IconButton>
                  {/* Remove button */}
                  <IconButton
                    onClick={() => removeImage(i)}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 2,
                      right: 2,
                      bgcolor: "rgba(0,0,0,0.55)",
                      color: "white",
                      p: 0.5,
                      "&:hover": { bgcolor: "rgba(0,0,0,0.75)" },
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                  {isMain && (
                    <Box sx={{
                      position: "absolute", bottom: 2, right: 2,
                      bgcolor: "warning.main", color: "white",
                      fontSize: "0.6rem", fontWeight: 700, px: 0.5, borderRadius: 0.5, lineHeight: 1.6,
                    }}>
                      MAIN
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
          <Button
            variant="outlined"
            startIcon={<PhotoCameraIcon />}
            onClick={() => fileInputRef.current?.click()}
            sx={{ alignSelf: "flex-start" }}
          >
            Upload Images
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => handleImageFiles(e.target.files)}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button onClick={onClose} disabled={saving} size="large">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={saving || !isValid}
          size="large"
          sx={{ minWidth: 120 }}
        >
          {saving ? "Saving…" : item ? "Update" : "Add Item"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ItemForm.displayName = "ItemForm";
