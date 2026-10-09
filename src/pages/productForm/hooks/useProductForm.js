import { useState, useEffect, useRef } from "react";

export function useProductForm(initial) {
  const [name, setName] = useState(initial?.name ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [stock, setStock] = useState(initial?.stock ?? "");

  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    setName(initial?.name ?? "");
    setPrice(initial?.price ?? "");
    setCategory(initial?.category ?? "");
    setStock(initial?.stock ?? "");
  }, [initial]);

  const buildData = () => ({
    name: name.trim(),
    price: Number(price) || 0,
    category: category.trim(),
    stock: Number(stock) || 0,
  });

  const isValid = () => name.trim().length > 0;

  return {
    name, setName,
    price, setPrice,
    category, setCategory,
    stock, setStock,
    nameRef,
    buildData,
    isValid,
  };
}