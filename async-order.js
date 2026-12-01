console.log("Начало");

setTimeout(() => {
  console.log("Таймер");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("Конец");
//===============================
console.log("1");

const promise = new Promise((resolve) => {
  console.log("2");
  resolve();
});

promise.then(() => {
  console.log("3");
});

console.log("4");
//===============================
async function showMessage() {
  console.log("Внутри: до await");
  await Promise.resolve();
  console.log("Внутри: после await");
}

console.log("Начало");
showMessage();
console.log("Конец");