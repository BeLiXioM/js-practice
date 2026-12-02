const assert = require("node:assert/strict");

function loadProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ name: "Мышь", price: 1200 }]);
    }, 1500);
  });
}

function loadSettings(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (shouldFail){
            reject(new Error("Не удалось загрузить настройки"));
        }
        else{
            resolve({ currency: "RUB" });
        }
    }, 500);
  });
}

async function loadPage() {
    try{
    const [products, settings] = await Promise.all([
    loadProducts(),
    loadSettings()
  ]);

  console.log(products);
  console.log(settings);
    } catch(error){
        console.log(error.message);
    }
}

loadPage();

async function loadProductNames(maxPrice) {
  const [products, settings] = await Promise.all([
    loadProducts(),
    loadSettings(true)
  ]);

  const names = products
  .filter(product => product.price <= maxPrice)
  .map(product => product.name);
  const currency = settings.currency;

  return { names, currency };
}

loadProductNames(1000)
  .then(result => {
    console.log('Результат:', result);
  })
  .catch(error => {
    console.error('Ошибка:', error.message);
  });

 async function checkLoads() {
  const results = await Promise.allSettled([
    loadProducts(),
    loadSettings(true)
  ]);

  for (const result of results){
    if (result.status === "fulfilled"){
        console.log(result.value);
    }
    else{
        console.log(result.reason.message);
    }
  };
  console.log(getLoadStats(results));
}

checkLoads();


function getLoadStats(results){
    const stats = results.reduce((result, stat) => {
        if(stat.status === "fulfilled"){
            result.successful += 1;
        }
        else{
            result.failed += 1;
        }
        return result;
    }, {successful: 0, failed: 0});
    return stats;
}


async function loadCatalogSummary(maxPrice) {
    const [products, settings] = await Promise.all([
        loadProducts(),
        loadSettings()
    ]);
    const filteredProducts = products.filter( product => product.price <= maxPrice);
    const names = filteredProducts.map(product => product.name);
    const total = filteredProducts.reduce((result, product) => {
        return result + product.price;
    }, 0);
    return {names, total, currency: settings.currency};
}

// loadCatalogSummary(1000)
// .then(summary => {
//     console.log(`Бюджет до 1000:`, summary);
// })
// .catch(error => {
//     console.error(`Ошибка при загрузке каталога:`, error);
//   });

//   loadCatalogSummary(1500)
// .then(summary => {
//     console.log(`Бюджет до 1500:`, summary);
// })
// .catch(error => {
//     console.error(`Ошибка при загрузке каталога:`, error);
//   });

  function getCatalogSummary(products, settings, maxPrice){
    const filteredProducts = products.filter( product => product.price <= maxPrice);
    const names = filteredProducts.map(product => product.name);
    const total = filteredProducts.reduce((result, product) => {
        return result + product.price;
    }, 0);
    return {names, total, currency: settings.currency};
  }

  async function compareBudgets() {
     const [products, settings] = await Promise.all([
        loadProducts(),
        loadSettings()
    ]);
    console.log(`Бюджет до 1000:`, getCatalogSummary(products, settings, 1000));
    console.log(`Бюджет до 1500:`, getCatalogSummary(products, settings, 1500));
  }

  compareBudgets().catch(error => {
  console.error(`Ошибка при загрузке каталога:`, error);
});

const actual = getCatalogSummary(
  [{ name: "Мышь", price: 1200 }],
  { currency: "RUB" },
  1500
);

assert.deepStrictEqual(actual, {
  names: ["Мышь"],
  total: 1200,
  currency: "RUB"
});

const actualBelowPrice = getCatalogSummary(
  [{ name: "Мышь", price: 1200 }],
  { currency: "RUB" },
  1000
);

assert.deepStrictEqual(actualBelowPrice, {
  names: [],
  total: 0,
  currency: "RUB"
});

const actualAtLimit = getCatalogSummary(
    [{name: "Мышь", price: 1200}], 
    {currency: "RUB"},
    1200
);

assert.deepStrictEqual(actualAtLimit, {
    names: ["Мышь"],
    total: 1200,
    currency: "RUB"
})

console.log("Три проверки пройдены");