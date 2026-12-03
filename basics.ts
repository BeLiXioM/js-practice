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
export {};