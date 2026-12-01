const tasks = [
  { title: "Повторить JS", completed: true },
  { title: "Написать тесты", completed: false },
  { title: "Изучить reduce", completed: false }
];

function getTaskStats(tasks){
const stats = tasks.reduce((result, task) => {
  result.total += 1;

  if (task.completed) {
    result.completed += 1;
  }
  else{
    result.active += 1;
  }

  return result;
}, { total: 0, completed: 0, active: 0});
return stats;
}

console.log(getTaskStats(tasks));
console.log(getTaskStats([]));


function groupTasks(tasks){
    const group = tasks.reduce((result, task) => {
        if ( task.completed === true){
            result.completed.push({ ...task });
        }
        else{
            result.active.push({ ...task });
        }
        return result;
    }, { completed: [], active: []});
    return group;
}

const groups = groupTasks(tasks);

console.log(groups.completed.length);
console.log(groups.active.length);
console.log(tasks.length);

function getStockStats(products){
    const stock = products.reduce((result, product) => {
        if (product.inStock){
            result.available += 1;
            result.availableTotal += product.price;
        }
        else{
            result.unavailable += 1;
        }
        return result;
    }, { available: 0, unavailable: 0, availableTotal: 0});
    return stock;
}

console.log(getStockStats([
  { price: 1200, inStock: true },
  { price: 15000, inStock: false },
  { price: 700, inStock: true }
]));

function getCartSummary(cart){
    const item = cart.reduce((result, cart) => {
        result.quantity += cart.quantity;
        result.total += cart.quantity * cart.price; 
        result.positions += 1;
        return result;
    }, {positions: 0, quantity: 0, total: 0});
    return item;
}

console.log(getCartSummary([
  { price: 1200, quantity: 2 },
  { price: 700, quantity: 3 }
]));