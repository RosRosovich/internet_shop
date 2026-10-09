import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { AppButton } from "./AppButton";

export function ConfirmDialog({
  open,
  title = "Подтвердите действие",
  message,
  confirmText = "OK",
  cancelText = "Отмена",
  onConfirm,
  onCancel,
  confirmVariant = "primary",
}) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      aria-labelledby="confirm-dialog-title"
    >
      <DialogTitle id="confirm-dialog-title">{title}</DialogTitle>
      {message && (
        <DialogContent>
          <DialogContentText>{message}</DialogContentText>
        </DialogContent>
      )}
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <AppButton variant="cancel" onClick={onCancel}>
          {cancelText}
        </AppButton>
        <AppButton variant={confirmVariant} onClick={onConfirm} autoFocus>
          {confirmText}
        </AppButton>
      </DialogActions>
    </Dialog>
  );
}