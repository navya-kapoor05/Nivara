//Nivara Catalogue
 import { calculateInventoryValue , calculateAvailableInventoryValue, getLowStockProducts, getOutOfStockProducts, getOutOfStockCount, getTotalProductCount, getAvailableProducts, getAvailableProductCount } from "./inventory.js";

 import {products} from "./products.js";

 import { addProduct, removeProduct, searchProducts, updateProductPrice, sortProductsByPrice } from "./productOperations.js";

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

const newProduct = {
    name : "Sofa",
    price: 2500,
    stock: 5
}
const newProduct2 = {
    name : "Velvet Curtains",
    price: 3500,
    stock: 10
}
displayInventorySummary();
addProduct({
    id: "NIV006",
    name: "Velvet Curtains",
    price: 3500,
    stock: 10
});
addProduct({
    id: "NIV001",
    name: "Cotton Bedsheets",
    price: 2000,
    stock: 5
});
addProduct({
    id: "NIV007",
    name: "Silk Curtains",
    price: -500,
    stock: 5
});