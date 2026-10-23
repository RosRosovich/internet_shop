import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./layout/AppLayout";
import ProductListPage from "../pages/productList/ProductListPage";
import ProductFormPage from "../pages/productForm/ProductFormPage";
import CategoryPage from "../pages/category/CategoryPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<ProductListPage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductFormPage mode="view" />} />
        <Route path="/product/:id/edit" element={<ProductFormPage mode="edit" />} />
        <Route path="/new" element={<ProductFormPage mode="add" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}