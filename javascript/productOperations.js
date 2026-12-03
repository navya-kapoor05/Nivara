import { products } from "./products.js";

export function addProduct(product){
    if(!product || typeof product.name !== "string" || !product.name.trim() || typeof product.category !== "string" || !product.category.trim() || !Number.isFinite(product.price) ||product.price<=0 || !Number.isInteger(product.stock) || product.stock<0 ){
        console.log("Invalid product details!");
        return;
    }
    else if(products.find(existingProduct => existingProduct.name.toLowerCase() === product.name.toLowerCase())){
        console.log("Product already exists!");
        return;
    }
    else{
        product.id = generateProductId();
        products.push(product);
        console.log("Product added successfully!");
    }
}

export function removeProduct(productName){
    const productIndex = products.findIndex(product => product.name === productName);
    if(productIndex !== -1){
        products.splice(productIndex,1);
        console.log("Product removed successfully!");
    }else{
        console.log("Product not found!");
    }
}

export function searchProducts(searchTerm){
    const results = products.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    if(results.length > 0){
        results.forEach(product => { 
            if(product.stock >0 ){
                console.log(`Product found: ${product.name} Price: ₹${product.price} (In Stock)`);
            }
            else{
                console.log(`Product found: ${product.name} Price: ₹${product.price} (Out of Stock)`);
            }
        });
    }else{
        console.log("No products found!");
    }
}

export function updateProductPrice(productName, newPrice){
    if(!Number.isFinite(newPrice) || newPrice <= 0){
        console.log("Invalid price!");
        return;
    }
    const productIndex = products.findIndex(product => product.name === productName);
    if(productIndex !== -1){
        products[productIndex].price = newPrice;
        console.log("Product price updated successfully!");
    }else{
        console.log("Product not found!");
    }
}

export function sortProductsByPrice(){
    return [...products].sort((a,b) => a.price - b.price);
}

export function purchaseProduct(productName, quantity){
    if(quantity <= 0 || !Number.isInteger(quantity) || typeof productName !== "string" || !productName.trim()){
        console.log("Product invalid quantity or invalid name!");
        return;
    }
    const purchasedProduct = products.find(product => {
        return product.name.toLowerCase() === productName.toLowerCase()
    });
    if(purchasedProduct){
        if(purchasedProduct.stock >= quantity){
            purchasedProduct.stock -= quantity;
            console.log(`Purchase successful! Total cost: ₹${purchasedProduct.price * quantity}`);
        }
        else if(purchasedProduct.stock === 0){
            console.log("Product is out of stock!");
        }
        else{
            console.log(`Insufficient stock! Only ${purchasedProduct.stock} units available.`);
        }
    }
    else{
        console.log("Product not found!");
    }
    
}

export function findProductById(productId) {
    return products.find(product => product.id === productId);
}

export function generateProductId() {
    let productCount = 0;
    products.forEach(product => {
        if(Number(product.id.slice(3))>productCount){
            productCount = Number(product.id.slice(3));
        }
    });
    return `NIV${String(productCount+1).padStart(3,'0')}`;
}

export function getProductsByCategory(category){
    const categoryProducts = products.filter(product => product.category.toLowerCase() === category.toLowerCase());
    if(categoryProducts.length > 0){
        return categoryProducts;
    }
    return [];
}

export function getProductsByPriceRange(minPrice, maxPrice){
    if(minPrice > maxPrice || !Number.isFinite(minPrice) || !Number.isFinite(maxPrice) || minPrice < 0 || maxPrice < 0){
        console.log("Invalid price range!");
        return [];
    }
    return products.filter(product => product.price>= minPrice && product.price<=maxPrice);
}
