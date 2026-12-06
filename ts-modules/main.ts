import type { Product } from "./product.ts";
import { getFinalPrice, getProductLabel } from "./product";
import { getTotalPrice, getOrderSummary, getOrderMessage } from "./order";
import type { OrderSummary } from "./order";



const book: Product = {
    name: "Книга",
    price: 1000,
    discount: 10,
}
const summary: OrderSummary = getOrderSummary([book]);

// console.log(book);
// console.log(getFinalPrice(book));
// console.log(getProductLabel(book));
// console.log(getTotalPrice([book]));
// console.log(getTotalPrice([])); 
console.log(getOrderMessage(summary));
console.log(getOrderMessage(getOrderSummary([])));