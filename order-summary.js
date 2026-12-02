const assert = require("node:assert/strict");

function getOrderSummary(cart){
    const re = cart.reduce((result, item) => {
        result.positions += 1;
        result.quantity += item.quantity;
        result.total += item.price * item.quantity;
        return result;
    }, {positions: 0, quantity: 0, total: 0});
    return re;
}

const actual = getOrderSummary(
    [
  { price: 1200, quantity: 2 },
  { price: 700, quantity: 3 }
]
);

assert.deepStrictEqual(actual, {
    positions: 2,
    quantity: 5,
    total: 4500
});

assert.deepStrictEqual(getOrderSummary([]), {
  positions: 0,
  quantity: 0,
  total: 0
});

assert.deepStrictEqual(getOrderSummary([{price: 500, quantity: 4}]), {
  positions: 1,
  quantity: 4,
  total: 2000
});

console.log("Все три проверки пройдены");