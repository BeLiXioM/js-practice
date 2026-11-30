function getTotalPrice(products){
    const amountPrice = products.reduce((total, product) => {
        return total + product.price;
    }, 0);
    return amountPrice;
}

console.log(getTotalPrice([
  { name: "Мышь", price: 1200 },
  { name: "Коврик", price: 700 }
])); 

console.log(getTotalPrice([]));

function getCartTotal(cart){
    const totalSum = cart.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);
    return totalSum;
}

console.log(getCartTotal([
  { price: 1200, quantity: 2 },
  { price: 700, quantity: 3 }
]));

function countCompletedTasks(tasks){
    const completed = tasks.reduce((total, task) => {
        if (task.completed){
            return total + 1;
        }
        return total;
    }, 0);
    return completed;
}

console.log(countCompletedTasks([
  { completed: true },
  { completed: false },
  { completed: true }
]));
console.log(countCompletedTasks([]));
console.log(countCompletedTasks([
  { completed: false },
  { completed: false }
]));

function getAvailableTotal(products){
    const AvaPriceProduct = products.reduce((total, product) => {
        if (product.inStock){
            return total + product.price;
        }
        return total;
    }, 0);
    return AvaPriceProduct;
}

console.log(getAvailableTotal([
  { price: 1200, inStock: true },
  { price: 700, inStock: true },
  { price: 15000, inStock: false }
]));