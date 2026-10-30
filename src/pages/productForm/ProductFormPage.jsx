import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Stack } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { selectProducts, selectProductsStatus } from "../../store/slices/productsSlice";
import { fetchProducts, createProduct, updateProduct } from "../../store/actions/productActions";
import { AppButton } from "../../shared/components/AppButton";
import { EmptyState } from "../../shared/components/EmptyState";
import { Loader } from "../../shared/components/Loader";
import { useDocumentTitle } from "../../shared/hooks/useDocumentTitle";
import { useEscapeKey } from "../../shared/hooks/useEscapeKey";
import { ProductForm } from "./components/ProductForm";

const TITLES = { view: "Просмотр товара", edit: "Редактирование товара", add: "Новый товар" };

export default function ProductFormPage({ mode = "add" }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  
  const isView = mode === "view";
  const isEdit = mode === "edit";

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const initial = (isView || isEdit) 
    ? products.find((p) => String(p.id) === String(id)) 
    : undefined;

  useDocumentTitle(isView ? `Просмотр: ${initial?.name || ""}` : isEdit ? `Редактирование: ${initial?.name || ""}` : "Новый товар");
  useEscapeKey(() => navigate(-1));

  if ((isView || isEdit) && (status === "loading" || status === "idle")) {
    return <Loader text="Загружаем информацию о товаре..." />;
  }

  if ((isView || isEdit) && !initial) {
    return (
      <Box>
        <EmptyState text="Товар не найден" />
        <Stack sx={{ alignItems: "center" }}>
          <AppButton variant="cancel" onClick={() => navigate("/")}>Вернуться в каталог</AppButton>
        </Stack>
      </Box>
    );
  }

  const handleSubmit = async (product) => {
    setIsSubmitting(true);
    try {
      if (isEdit) {
        await dispatch(updateProduct({ ...initial, ...product })).unwrap();
        navigate(`/product/${product.id}`);
      } else {
        const created = await dispatch(createProduct(product)).unwrap();
        navigate(`/product/${created.id}`);
      }
    } catch (err) {
      alert(`Ошибка сохранения: ${err}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) return <Loader text="Сохранение..." />;

  return (
    <Box>
      <Stack direction="row" sx={{ alignItems: "center" }} spacing={1} mb={3}>
        <AppButton variant="default" startIcon={<ArrowBack />} onClick={() => navigate(-1)}>
          Назад
        </AppButton>
      </Stack>
      <Typography variant="h4" mb={3}>{TITLES[mode]}</Typography>
      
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