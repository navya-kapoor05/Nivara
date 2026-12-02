import { products} from "./products.js";

export function calculateInventoryValue(){
    return products.reduce((accumulator,product)=> accumulator+(product.price*product.stock),0);
}

export function calculateAvailableInventoryValue() {
    const availableProducts = products.filter(product => product.stock > 0);

    return availableProducts.reduce(
        (total, product) => total + (product.price*product.stock), 0
    );
}

export function getLowStockProducts(threshold) {
    const lowStockProducts = products.filter(product => product.stock < threshold);
    return lowStockProducts;
}

export function getOutOfStockProducts(){
    return products.filter(product => product.stock === 0);
}

export function getOutOfStockCount(){
    return getOutOfStockProducts().length;
}

export function getTotalProductCount(){
    return products.length;
}
export function getAvailableProducts(){
    return products.filter(product => product.stock > 0);
}
export function getAvailableProductCount(){
    return getAvailableProducts().length;
}

console.log("Threshold 5:", getLowStockProducts(5));
console.log("Threshold 3:", getLowStockProducts(3));
console.log("Out of Stock:", getOutOfStockProducts());
console.log("Out of Stock Count:", getOutOfStockCount());
console.log("Total Product Count:", getTotalProductCount());
console.log("Available Product Count:", getAvailableProductCount());
