const BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001/products";

const handleResponse = async (res) => {
  if (!res.ok) {
    throw new Error(`Ошибка сервера: ${res.status} ${res.statusText}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
};

const ProductAPI = {
  all() {
    return fetch(BASE_URL).then(handleResponse);
  },
  get(id) {
    return fetch(`${BASE_URL}/${id}`).then(handleResponse);
  },
  add(product) {
    return fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    }).then(handleResponse);
  },
  update(product) {
    return fetch(`${BASE_URL}/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    }).then(handleResponse);
  },
  delete(id) {
    return fetch(`${BASE_URL}/${id}`, { method: "DELETE" }).then(handleResponse);
  },
};

export default ProductAPI;