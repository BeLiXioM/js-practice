import type { Product } from "./product";
import { getFinalPrice } from "./product";
import  { loadProducts } from "./load-products";

export function getTotalPrice(products: Product[]): number{
        const total = products.reduce((total, product) => {
            return total + getFinalPrice(product); 
        }, 0)
        return total;
}

export type OrderSummary = {
    count: number;
    total: number;
    name: string[];
};

export function getOrderSummary(product: Product[]): OrderSummary{
    return  {
        count: product.length,
        total: getTotalPrice(product),
        name: product.map(product => product.name),
    };
}

export function getOrderMessage(summary: OrderSummary): string{
    if ( summary.count === 0){
        return "Заказ пуст";
    }
        return `Товаров: ${summary.count}. Итого: ${summary.total} ₽`; 
    
}

export async function loadOrderSummary(
  shouldFail: boolean = false
): Promise<OrderSummary>{
    const products: Product[] = await loadProducts(shouldFail);
    return getOrderSummary(products);
}