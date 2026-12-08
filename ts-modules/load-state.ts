import type { Product } from "./product";
import { loadProducts } from "./load-products";
import { getOrderMessage, getOrderSummary } from "./order";

export type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; products: Product[] }
  | { status: "error"; message: string };

  export function getLoadMessage(state: LoadState): string{
    if (state.status === "idle"){
        return  "Загрузка не началась";
    }
    if (state.status === "loading"){
        return "Загрузка...";
    }
    if (state.status === "success"){
        return `Загружено товаров: ${state.products.length}`;
    }
        return state.message;
  }

  export async function loadProductsState(
  shouldFail: boolean = false
): Promise<LoadState>{
    try {
       const products = await loadProducts(shouldFail);
        return { status: "success", products };
    }
    catch (error){
        if (error instanceof Error) {
    return { status: "error", message: error.message };
    } else {
    return { status: "error", message: "Неизвестная ошибка" };
     }
    }
}

export function getLoadSummaryMessage(state: LoadState): string{
    if (state.status === "idle"){
        return "Загрузка не началась"
    }
    if (state.status === "loading"){
        return "Загрузка..."
    }
    if (state.status === "success"){
        const summary = getOrderSummary(state.products);
        const total = getOrderMessage(summary);
        return total;
    }
    return state.message;
}