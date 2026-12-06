export type Product = {
    name: string;
    price: number;
    discount?: number;
}

export function getFinalPrice(product: Product): number{
    if (product.discount === undefined) {
        return product.price;
    }
    else{
    return product.price - (product.price * product.discount / 100);
    }
}

export function getProductLabel(product: Product): string{
    const price = getFinalPrice(product);
    return `${product.name}. Цена: ${price} ₽`
}
