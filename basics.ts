function calculateTotal(price: number, quantity: number): number{
    return price * quantity;
}

console.log(calculateTotal(400, 3));
// console.log(calculateTotal("400", 3));

function isAffordable(price: number, budget: number): boolean{
 return price <= budget;
}

console.log(isAffordable(700, 1000));
console.log(isAffordable(1200, 1000));

function getPriceLabel(price: number): string{
    return `Цена: ${price} ₽`;
}

console.log(getPriceLabel(700));

type Product = {
  name: string;
  price: number;
  discount?: number;
};

const notebook: Product = {
  name: "Блокнот",
  price: 700,
};

const pen: Product = { name: "Ручка", price: 100 };
const book: Product = { name: "Книга", price: 1000, discount: 10 };

function getProductLabel(product: Product): string {
  return `${product.name}. ${getPriceLabel(getFinalPrice(product))}`;
}

const productss: Product[] = [
  { name: "Блокнот", price: 700 },
  { name: "Ручка", price: 100 },
];

function getProductLabels(product: Product[]): string[]{
    return product.map(product => getProductLabel(product));
}

console.log(getProductLabels(productss));

function getFinalPrice(product: Product): number{
    if (product.discount === undefined) {
        return product.price;
    }
    else{
    return product.price - (product.price * product.discount / 100);
    }
}

console.log(getFinalPrice(pen));
console.log(getFinalPrice(book)); 
console.log(getFinalPrice({ name: "Карандаш", price: 50, discount: 0 })); 
console.log(getProductLabel(book));
console.log(getProductLabel(pen));

function getTotalPrice(products: Product[]): number{
    return products.reduce((result, product) => {
        return result + getFinalPrice(product);
    }, 0)
    
}
console.log(getTotalPrice([pen, book]));
console.log(getTotalPrice([]));

function getAffordableProducts(products: Product[], budget: number): Product[]{
    return products.filter(product => getFinalPrice(product) <= budget)
}
console.log(getAffordableProducts([pen, book], 500));
console.log(getAffordableProducts([pen, book], 900));

function getAffordableLabels(products: Product[], budget: number): string[]{
    return getProductLabels(getAffordableProducts(products, budget));
}
console.log(getAffordableLabels([pen, book], 500));
console.log(getAffordableLabels([pen, book], 900));

function getDiscountedProducts(products: Product[]): Product[]{
    return products.filter(product => product.discount !== undefined && product.discount > 0);
}

console.log(getDiscountedProducts([pen, book]));
console.log(getDiscountedProducts([]));  

function findProductByName(products: Product[], name: string): Product | undefined {
    return products.find( product => product.name === name);
}
console.log(findProductByName([pen, book], "Книга"));
console.log(findProductByName([pen, book], "Ластик"));

const foundProduct = findProductByName([pen, book], "Ластик");

if (foundProduct !== undefined) {
  console.log(foundProduct.price);
}
else{
    console.log("Товар не найден");
}

function getProductLabelByName(products: Product[], name: string): string{
    const product = findProductByName(products, name);
    if (product === undefined){
        return "Товар не найден"
    }
     return getProductLabel(product);
}
console.log(getProductLabelByName([pen, book], "Книга"));
console.log(getProductLabelByName([pen, book], "Ластик"));
console.log(getProductLabelByName([], "Книга"));

function getFinalPriceByName(products: Product[], name: string): number | undefined{
    const product = findProductByName(products, name);
    if (product === undefined ){
        return undefined;
    }
    return getFinalPrice(product);
}
console.log(getFinalPriceByName([pen, book], "Книга"));  
console.log(getFinalPriceByName([pen, book], "Ластик"));

const gift: Product = { name: "Подарок", price: 0 };

function isProductAffordableByName(products: Product[], name: string, budget: number): boolean{
    const product = getFinalPriceByName(products, name);
    if (product === undefined){
        return false;
    }
    else{
        return product <= budget;
    }
}
console.log(isProductAffordableByName([pen, book], "Книга", 900)); 
console.log(isProductAffordableByName([pen, book], "Книга", 500)); 
console.log(isProductAffordableByName([pen, book], "Ластик", 500));
console.log(isProductAffordableByName([gift], "Подарок", 0)); 

function findNumberAbove(numbers: number[], limit: number): number | undefined{
    return numbers.find( number => number > limit);
}
console.log(findNumberAbove([3, 10, 7], 5));
console.log(findNumberAbove([3, 10, 7], 20));
const foundNumber = findNumberAbove([0, 5], 10);
if (foundNumber !== undefined) {
  console.log(foundNumber);
} else {
  console.log("Число не найдено");
}

function getNumberLabel(number: number | undefined): string{
    if (number === undefined){
        return "Число не найдено";
    }
    return `Найдено: ${number}`;
}
console.log(getNumberLabel(0));
console.log(getNumberLabel(10));
console.log(getNumberLabel(undefined));
console.log(getNumberLabel(findNumberAbove([0, 5], -1)));

function formatId(id: number | string): string {
    if (typeof id === "string"){
  return id.toUpperCase();
    }
    return String(id);
}
console.log(formatId("ab-12"));
console.log(formatId(123));

function getValueLength(value: number | string): number{
    if (typeof value === "string"){
        return value.length;
    }
    const text = String(value);
    return text.length;
}
console.log(getValueLength("Привет"));
console.log(getValueLength(123));
console.log(getValueLength(0));

function getPurchaseMessage( products: Product[], name: string, budget: number): string{
    const product = findProductByName(products, name);

  if (product === undefined) {
    return "Товар не найден";
  }

  const finalPrice = getFinalPrice(product);

  if (finalPrice > budget) {
    return "Недостаточно денег";
  }

  return `Можно купить: ${getProductLabel(product)}`;
}
console.log(getPurchaseMessage([pen, book], "Книга", 900));
console.log(getPurchaseMessage([pen, book], "Книга", 500));
console.log(getPurchaseMessage([pen, book], "Ластик", 500));
console.log(getPurchaseMessage([gift], "Подарок", 0));

type OrderSummary = {
    count: number;
    total: number;
    name: string[];
}

const summary: OrderSummary = {
  count: 2,
  total: 1000,
  name: ["Ручка", "Книга"]
}
console.log(summary);

function getOrderSummary( products: Product[]): OrderSummary{
    return {
    count: products.length,
    total: getTotalPrice(products),
    name: products.map(product => product.name)
  };
}
console.log(getOrderSummary([pen, book]));
console.log(getOrderSummary([]));
console.log(getOrderSummary([gift]));
console.log(getOrderSummary([pen, book, gift]));

function getAffordableOrderSummary(products: Product[], budget: number): OrderSummary{
    const product = getAffordableProducts(products, budget);
    return getOrderSummary(product);
}
console.log(getAffordableOrderSummary([pen, book, gift], 100));
console.log(getAffordableOrderSummary([pen, book], 50));

function canAffordOrder(products: Product[], budget: number): boolean{
    const product = getOrderSummary(products);
    return product.total <= budget;
}
console.log(canAffordOrder([pen, book, gift], 900));
console.log(canAffordOrder([pen, book, gift], 1000));
console.log(canAffordOrder([], 0));

function getOrderMessage(summary: OrderSummary): string{
    if (summary.count === 0){
        return "Заказ пуст";
    }
       return `Товаров: ${summary.count}. Итого: ${summary.total} ₽`;   
}
console.log(getOrderMessage(getOrderSummary([pen, book])));
console.log(getOrderMessage(getOrderSummary([])));
console.log(getOrderMessage(getOrderSummary([gift])));

const emptySummary = getOrderSummary([]);

console.assert(emptySummary.count === 0, "Пустой заказ: неверное количество");
console.assert(emptySummary.total === 0, "Пустой заказ: неверная сумма");
console.assert(emptySummary.name.length === 0, "Пустой заказ: названия должны отсутствовать");

type ProductFilter = (product: Product) => boolean;

const hasDiscount: ProductFilter = product => product.discount !== undefined && product.discount > 0;
console.log(hasDiscount(pen));
console.log(hasDiscount(book));
console.log(hasDiscount({ name: "Карандаш", price: 50, discount: 0 }));

function selectProducts(products: Product[], filter: ProductFilter): Product[]{
    return products.filter(filter);
}
console.log(selectProducts([pen, book, gift], hasDiscount));

const isUnder500: ProductFilter = product => getFinalPrice(product) <= 500;
console.log(selectProducts([pen, book, gift], isUnder500));

function createPriceFilter(budget: number): ProductFilter{
    return (product: Product): boolean => {
    return getFinalPrice(product) <= budget;
  };
}
const isUnder100 = createPriceFilter(100);
const isUnder900 = createPriceFilter(900);

console.log(selectProducts([pen, book, gift], isUnder100));
console.log(selectProducts([pen, book, gift], isUnder900));

export {};