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