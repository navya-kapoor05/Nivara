let heading = document.getElementById("main-heading");
console.log(heading);

heading.innerHTML = "<span>Nivara</span>";

let products = document.querySelectorAll(".product-name");
console.log(products);

products.forEach((product) =>{
    product.textContent = "Nivara Collection";
});

let newProduct = document.createElement("h2");
newProduct.textContent = "New Product";
document.body.appendChild(newProduct);
/*let userName = prompt("What is your name?");
if (userName && userName.trim() !== "") {
    console.log(`Welcome to Nivara, ${userName}!`);
}
else{
    console.log(`Welcome to Nivara!`);
}

let productName = prompt("Enter the product name you want to add");


    if (!productName || productName.trim() === "") {
        console.log("Invalid Product Name!");
    }
    else{
        productName = productName.trim();
        console.log("Valid product name!");
        let priceInput = prompt("Enter the product price");
        if(priceInput === null){
            console.log("Product addition cancelled.");
        }
        else{
            let productPrice = Number(priceInput);
            if(Number.isNaN(productPrice) || productPrice <= 0){
                console.log("Invalid Price!");
            }
            else{
                let isConfirmed = confirm("Do you want to confirm the product addition?");

                if (isConfirmed) {
                    console.log("Admin confirmed product addition!");
                    alert(`Product Added Successfully!\nProduct Name: ${productName}\nProduct Price: ₹${productPrice.toFixed(2)}`);
                } else {
                    console.log("Product addition cancelled.");
                }
            }
        }
    }

*/