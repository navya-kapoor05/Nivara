//Nivara Catalogue
 import { calculateInventoryValue , calculateAvailableInventoryValue, getLowStockProducts, getOutOfStockProducts, getOutOfStockCount, getTotalProductCount, getAvailableProducts, getAvailableProductCount } from "./inventory.js";

 import {products} from "./products.js";

 import { addProduct, removeProduct, searchProducts, updateProductPrice, sortProductsByPrice } from "./productOperations.js";

import calculateFinalPrice from "./pricing.js";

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
addProduct(newProduct);
addProduct(newProduct2);
console.log(calculateFinalPrice(2500));
//removeProduct("Blue Bedsheets");
searchProducts("Blue bedsheets");
searchProducts("curtains");
searchProducts("BLINDS");
searchProducts("sofa");
updateProductPrice("Luxury Blinds", 4800);
addProduct({ name: "   ", price: 2000, stock: 5 });
addProduct({ name: "Silk Curtains", price: "hello", stock: 5 });
addProduct({ name: "Cotton Bedsheets", price: 2200, stock: 8 });
addProduct();
console.log(products);
console.log(`Total Inventory Value: ₹${calculateInventoryValue()}`);
console.log(`Available Inventory Value: ₹${calculateAvailableInventoryValue()}`);
console.log(`Low Stock Products:`, getLowStockProducts(5));
console.log(`Out of Stock Products:`, getOutOfStockProducts());
console.log(`Out of Stock Count: ${getOutOfStockCount()}`);
console.log(`Total Product Count: ${getTotalProductCount()}`);
console.log(`Available Product Count: ${getAvailableProductCount()}`);
const sortedProducts = sortProductsByPrice();
sortedProducts.forEach(product => console.log(`Product: ${product.name} Price: ₹${product.price}`));