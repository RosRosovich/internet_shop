const ProductAPI = {
  products: [
    { id: 1, name: "Ноутбук Lenovo", price: 1850, category: "Электроника", stock: 12 },
    { id: 2, name: "Смартфон Xiaomi", price: 850, category: "Электроника", stock: 30 },
    { id: 3, name: "Наушники Sony", price: 270, category: "Электроника", stock: 5 },
    { id: 4, name: "Кроссовки Nike", price: 320, category: "Одежда и обувь", stock: 18 },
    { id: 5, name: "Футболка Basic", price: 45, category: "Одежда и обувь", stock: 50 },
    { id: 6, name: "Кофемашина De'Longhi", price: 620, category: "Дом и сад", stock: 7 },
    { id: 7, name: "Набор кастрюль", price: 150, category: "Дом и сад", stock: 0 },
    { id: 8, name: "Крем для лица", price: 35, category: "Красота и здоровье", stock: 100 },
    { id: 9, name: "Гантели 5 кг", price: 80, category: "Спорт и отдых", stock: 15 },
    { id: 10, name: "Конструктор LEGO", price: 120, category: "Детские товары", stock: 25 },
  ],

  all() { return this.products; },
  get(id) { return this.products.find((p) => p.id === Number(id)); },
  delete(id) { this.products = this.products.filter((p) => p.id !== Number(id)); return true; },
  add(product) {
    let newProduct = product;
    if (!newProduct.id) {
      const maxId = this.products.reduce((max, p) => (p.id > max ? p.id : max), 0);
      newProduct = { ...newProduct, id: maxId + 1 };
    }
    this.products = [...this.products, newProduct];
    return newProduct;
  },
  update(product) {
    this.products = this.products.map((p) =>
      p.id === product.id ? { ...p, ...product } : p
    );
    return product;
  },
};

export default ProductAPI;