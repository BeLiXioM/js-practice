// some - хотя бы 1 условие 
const tasks = [
  { id: 1, title: "Повторить JS", completed: true },
  { id: 2, title: "Написать тесты", completed: false },
  { id: 3, title: "Изучить массивы", completed: false }
];

const hasCompleted = tasks.some(task => task.completed);
console.log(hasCompleted);

function hasActiveTasks(tasks){
    const hasActive = tasks.some(task => !task.completed);
    return hasActive;
}

console.log(hasActiveTasks([]));

const products = [
  { name: "Мышь", price: 1200, inStock: true },
  { name: "Коврик", price: 700, inStock: true },
  { name: "Монитор", price: 15000, inStock: false }
];

function hasAffordableProduct(products, maxPrice){
    const affProduct = products.some( product => product.inStock && product.price <= maxPrice );
    return affProduct;
}

console.log(hasAffordableProduct(products, 1000));
console.log(hasAffordableProduct(products, 500));

// every - все подходят
function allTaskCompleted(tasks){
    const allCompleted = tasks.length > 0 && tasks.every(task => task.completed);
    return allCompleted;
}

console.log(allTaskCompleted([{ id: 1, title: "Повторить JS", completed: true }, 
    { id: 2, title: "Написать тесты", completed: false },
]))
console.log(allTaskCompleted([{ id: 1, title: "Повторить JS", completed: true }]));

function availableProducts(products){
    const avaProducts = products.filter( product => product.inStock);
    return avaProducts;
}

function arePricesValid(products){
    const prValid = products.every(product => typeof product.price === "number" && product.price >= 0);
    return prValid;
}

function getInvalidProducts(products){
    const invalid = products.filter(product => typeof product.price !== "number" || product.price < 0);
    return invalid;
}

function canCheckout(cart){
    return cart.length > 0 && cart.every(product =>  product.inStock && Number.isInteger(product.quantity) && product.quantity > 0);
}

console.log(canCheckout([]));
console.log(canCheckout([{ inStock: true, quantity: 2 }]));
console.log(canCheckout([{ inStock: false, quantity: 1 }]));

[2, 4, 7, 8].filter(number => {
  return number % 2 === 0;
});

function findUnavailableProduct(products){
    const first = products.find(product => !product.inStock);
    return first;
}

function getUnavailableName(products){
    const product = findUnavailableProduct(products);
    return product?.name ?? "Все товары доступны";
}

console.log(getUnavailableName([
  { name: "Мышь", inStock: true },
  { name: "Монитор", inStock: false }
]));

console.log(getUnavailableName([
  { name: "Мышь", inStock: true }
]));

function getAffordableNames(products, maxPrice){
    const productName = products.filter(product => product.inStock && product.price <= maxPrice);
    return productName.map(product => product.name);
}

console.log(getAffordableNames(products, 1000));

function getActiveTitles(tasks){
    const productComp = tasks.filter( product => !product.completed);
    return productComp.map( product => product.title);
}

console.log(getActiveTitles([
  { title: "Повторить JS", completed: true },
  { title: "Написать тесты", completed: false }
]));