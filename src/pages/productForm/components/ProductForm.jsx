import { TextField, Stack, Box } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { AppButton } from "../../../shared/components/AppButton";
import { useProductForm } from "../hooks/useProductForm";

export function ProductForm({
  initial,
  mode = "add",
  onSubmit,
  onCancel,
  onEdit,
}) {
  const {
    name, setName,
    price, setPrice,
    category, setCategory,
    stock, setStock,
    nameRef,
    buildData,
    isValid,
  } = useProductForm(initial);

  const readOnly = mode === "view";
  const isEdit = mode === "edit";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid()) return;
    const data = buildData();
    onSubmit(isEdit ? { ...initial, ...data } : data);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 480 }}>
      <Stack spacing={2.5}>
        <TextField
          inputRef={nameRef}
          label="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          fullWidth
          disabled={readOnly}
          InputProps={{ readOnly }}
        />
        <TextField
          label="Цена, BYN"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          inputProps={{ min: 0, step: "0.01" }}
          fullWidth
          disabled={readOnly}
          InputProps={{ readOnly }}
        />
        <TextField
          label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          fullWidth
          disabled={readOnly}
          InputProps={{ readOnly }}
        />
        <TextField
          label="Остаток, шт."
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          inputProps={{ min: 0 }}
          fullWidth
          disabled={readOnly}
          InputProps={{ readOnly }}
        />

        <Stack direction="row" spacing={1} pt={1}>
          {readOnly ? (
            <AppButton
              variant="primary"
              startIcon={<EditIcon />}
              onClick={onEdit}
            >
              Редактировать
            </AppButton>
          ) : (
            <AppButton variant="primary" type="submit">
              {isEdit ? "Сохранить" : "Добавить"}
            </AppButton>
          )}
          <AppButton variant="cancel" onClick={onCancel}>
            Назад
          </AppButton>
        </Stack>
      </Stack>
    </Box>
  );
}