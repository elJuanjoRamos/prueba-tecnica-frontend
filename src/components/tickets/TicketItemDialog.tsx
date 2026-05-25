import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Typography,
  Box,
} from "@mui/material";

import type { Product, TicketItem } from "../../types/types";

interface Props {
  open: boolean;
  products: Product[];
  item: TicketItem | null;
  onClose: () => void;
  onSave: (data: {
    productId: number;
    totalQty: number;
    price: number;
  }) => Promise<void>;
}

function TicketItemDialog({
  open,
  products,
  item,
  onClose,
  onSave,
}: Props) {
  const [productId, setProductId] = useState<any>("");
  const [totalQty, setTotalQty] = useState<any>("");
  const [price, setPrice] = useState<any>("");
  const [saving, setSaving] = useState(false);

  const total = Number(totalQty || 0) * Number(price || 0);

  useEffect(() => {
    if (item) {
      setProductId(item.product?.id);
      setTotalQty(item.totalQty);
      setPrice(item.price);
    } else {
      setProductId("");
      setTotalQty("");
      setPrice("");
    }
  }, [item, open]);

  const save = async () => {
    if (!productId || !totalQty || !price) return;

    try {
      setSaving(true);

      await onSave({
        productId: Number(productId),
        totalQty: Number(totalQty),
        price: Number(price),
      });

      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {item ? "Editar Producto" : "Agregar Producto"}
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            pt: 1,
          }}
        >
          <TextField
            select
            label="Producto"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            required
            fullWidth
          >
            {products.map((product) => (
              <MenuItem key={product.id} value={product.id}>
                {product.code} - {product.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Cantidad"
            type="number"
            value={totalQty}
            onChange={(event) => setTotalQty(event.target.value)}
            required
            fullWidth
          />

          <TextField
            label="Precio"
            type="number"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            required
            fullWidth
          />

          <Typography variant="body1" sx={{ fontWeight: 700 }}>
            Total: ${total.toFixed(2)}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          Cancelar
        </Button>

        <Button
          onClick={save}
          variant="contained"
          disabled={saving || !productId || !totalQty || !price}
        >
          {saving ? "Guardando..." : "Guardar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TicketItemDialog;