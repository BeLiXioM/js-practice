import type { Product } from "./product";
import { getFinalPrice, getProductLabel } from "./product";
import { getTotalPrice, getOrderSummary, getOrderMessage } from "./order";
import type { OrderSummary } from "./order";
import { loadProducts } from "./load-products";
import { loadOrderSummary } from "./order";
import { getLoadMessage, loadProductsState, getLoadSummaryMessage } from "./load-state";



const book: Product = {
    name: "Книга",
    price: 1000,
    discount: 10,
}

async function main(): Promise<void> {
  const successState = await loadProductsState();
  console.log(getLoadSummaryMessage(successState));

  const errorState = await loadProductsState(true);
  console.log(getLoadSummaryMessage(errorState));
}

main();

const summary: OrderSummary = getOrderSummary([book]);

console.log(getLoadSummaryMessage({
  status: "success",
  products: [{ name: "Подарок", price: 0 }],
}));
// console.log(getLoadSummaryMessage({ status: "idle" }));
// console.log(getLoadSummaryMessage({ status: "loading" }));
// console.log(getLoadSummaryMessage({
//   status: "error",
//   message: "Нет соединения",
// }));
// console.log(getLoadSummaryMessage({
//   status: "success",
//   products: [],
// }));
// console.log(getLoadSummaryMessage({
//   status: "success",
//   products: [
//     { name: "Ручка", price: 100 },
//     { name: "Книга", price: 1000, discount: 10 },
//   ],
// }));

// console.log(getLoadMessage({ status: "idle" }));
// console.log(getLoadMessage({ status: "loading" }));
// console.log(getLoadMessage({ status: "success", products: [book] }));
// console.log(getLoadMessage({ status: "error", message: "Нет соединения" }));

// console.log(book);
// console.log(getFinalPrice(book));
// console.log(getProductLabel(book));
// console.log(getTotalPrice([book]));
// console.log(getTotalPrice([])); 
// console.log(getOrderMessage(summary));
// console.log(getOrderMessage(getOrderSummary([])));