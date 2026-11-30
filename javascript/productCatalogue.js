//Nivara Catalogue
 import { calculateInventoryValue , calculateAvailableInventoryValue, getLowStockProducts, getOutOfStockProducts, getOutOfStockCount, getTotalProductCount, getAvailableProducts, getAvailableProductCount } from "./inventory.js";

 import {products} from "./products.js";

 import { addProduct, removeProduct, searchProducts, updateProductPrice, sortProductsByPrice, purchaseProduct, findProductById, generateProductId, getProductsByCategory, getProductsByPriceRange} from "./productOperations.js";

import calculateFinalPrice from "./pricing.js";

export function displayInventorySummary(){
    console.log(`========== NIVARA INVENTORY ==========`)
    console.log();
    console.log(`Total Product Count: ${getTotalProductCount()}`);
    console.log(`Available Product Count: ${getAvailableProductCount()}`);
    console.log(`Out of Stock Count: ${getOutOfStockCount()}`);
    console.log();
    console.log(`Total Inventory Value: ₹${calculateInventoryValue()}`);
    console.log(`Available Inventory Value: ₹${calculateAvailableInventoryValue()}`);
    console.log();
    console.log(`======================================`);
    console.log();
    console.log("---------- LOW STOCK ALERTS ----------");
    console.log();
    getLowStockProducts().forEach(product => {
        console.log(`${product.name}  |  ${product.stock} units`);
    });
    console.log();
    console.log("--------------------------------------");
}
displayInventorySummary();
addProduct({
    name: "Velvet Curtains",
    price: 3500,
    stock: 10,
    category: "Curtains"
});
addProduct({
    name: "Cotton Bedsheets",
    price: 2000,
    stock: 5,
    category: "Bedsheets"
});
addProduct({
    name: "Silk Curtains",
    price: -500,
    stock: 5,
    category: "Curtains"
});

console.log(getProductsByCategory("curtains"));
console.log(getProductsByCategory("BLINDS"));
console.log(getProductsByCategory("bedsheets"));
console.log("--------------------------------------");
console.log(getProductsByPriceRange(1000, 3000));
console.log(getProductsByPriceRange(2000, 5000));
console.log(getProductsByPriceRange(5000, 8000));
console.log(getProductsByPriceRange(3000, 1000));