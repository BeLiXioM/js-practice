const priceInput = "700";
const delivery = 250;

const total = Number(priceInput) + delivery;
console.log(total);

function parsePrice(value){
    const result = value.trim();
    if (result === ""){
        return null;
    }
    const price = Number(result);
    if (Number.isNaN(price)) {
    return null;
    }
    else {
        return price;
    }
}

console.log(parsePrice("700"));  
console.log(parsePrice("текст")); 

function getPriceMessage(value){
    const price = parsePrice(value);
    if (price === null){
        return "Некорректная цена";
    }
    else{
        return `Цена: ${price} ₽`;
    }
}

console.log(getPriceMessage("0"));
console.log(getPriceMessage("700"));
console.log(getPriceMessage(""));
console.log(getPriceMessage("текст"));

function getUserName(user){
    return user?.name ?? "Гость";
}

console.log(getUserName());

function getCity(user){
    return user?.address?.city ?? "Не указан";
}

function getTaskLimit(settings){
    return settings?.planner?.limit ?? 10;
}

console.log(getTaskLimit({ planner: { limit: 0 } })); 
console.log(getTaskLimit({ planner: {} }));           
console.log(getTaskLimit(null));    

function getDeliveryPrice(settings){
    const result = settings?.delivery?.price ?? 250;
    if ( typeof result === "string" && result.trim() === ""){
        return null;
    }
    const pr = Number(result);
    if (Number.isNaN(pr)){
        return null;
    }
    else{
        return pr;
    }
}
console.log(getDeliveryPrice({ delivery: { price: "   " } }));
console.log(getDeliveryPrice({ delivery: { price: 0 } }));
console.log(getDeliveryPrice(null));      