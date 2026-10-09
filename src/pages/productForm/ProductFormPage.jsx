import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Stack } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ProductAPI from "../../shared/services/productService";
import { AppButton } from "../../shared/components/AppButton";
import { EmptyState } from "../../shared/components/EmptyState";
import { useDocumentTitle } from "../../shared/hooks/useDocumentTitle";
import { useEscapeKey } from "../../shared/hooks/useEscapeKey";
import { ProductForm } from "./components/ProductForm";

const TITLES = {
  view: "Просмотр товара",
  edit: "Редактирование товара",
  add: "Новый товар",
};

export default function ProductFormPage({ mode = "add" }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isView = mode === "view";
  const isEdit = mode === "edit";
  const initial = isView || isEdit ? ProductAPI.get(id) : undefined;

  const docTitle = isView
    ? `Просмотр: ${initial?.name ?? "не найдено"}`
    : isEdit
    ? `Редактирование: ${initial?.name ?? "не найдено"}`
    : "Новый товар";

  useDocumentTitle(docTitle);
  useEscapeKey(() => navigate(-1));

  if ((isView || isEdit) && !initial) {
    return (
      <Box>
        <EmptyState text="Товар не найден" />
        <Stack alignItems="center">
          <AppButton variant="cancel" onClick={() => navigate("/")}>
            Вернуться в каталог
          </AppButton>
        </Stack>
      </Box>
    );
  }

  const handleSubmit = (product) => {
    if (isEdit) {
      ProductAPI.update(product);
      navigate(`/product/${product.id}`);
    } else {
      const created = ProductAPI.add(product);
      navigate(`/product/${created.id}`);
    }
  };

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} mb={3}>
        <AppButton
          variant="default"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
        >
          Назад
        </AppButton>
      </Stack>

      <Typography variant="h4" mb={3}>
        {TITLES[mode]}
      </Typography>

      <ProductForm
        initial={initial}
        mode={mode}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
        onEdit={() => navigate(`/product/${id}/edit`)}
      />
    </Box>
  );
}