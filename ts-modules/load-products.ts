import type { Product } from "./product";

export async function loadProducts(shouldFail: boolean = false): Promise<Product[]> {
    if (shouldFail) {
    throw new Error("Не удалось загрузить товары");
    }
    return [
  { name: "Ручка", price: 100 },
  { name: "Книга", price: 1000, discount: 10 },
];
}

