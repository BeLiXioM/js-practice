import type { Product } from "./product";
import { getFinalPrice, getProductLabel } from "./product";
import { getTotalPrice, getOrderSummary, getOrderMessage } from "./order";
import type { OrderSummary } from "./order";
import { loadProducts } from "./load-products";
import { loadOrderSummary } from "./order";



const book: Product = {
    name: "Книга",
    price: 1000,
    discount: 10,
}

async function main(): Promise<void> {
    try{
  const products = await loadProducts();
  const summary = await loadOrderSummary();
  const message = getOrderMessage(summary);
  console.log(message);
}
catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    console.log("Неизвестная ошибка");
  }
}

}

main();

const summary: OrderSummary = getOrderSummary([book]);

// console.log(book);
// console.log(getFinalPrice(book));
// console.log(getProductLabel(book));
// console.log(getTotalPrice([book]));
// console.log(getTotalPrice([])); 
// console.log(getOrderMessage(summary));
// console.log(getOrderMessage(getOrderSummary([])));