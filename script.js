let products = JSON.parse(localStorage.getItem("svfProducts")) || [];

function displayProducts() {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (products.length === 0) {
        productList.innerHTML = "<p>No products available.</p>";
        return;
    }

    products.forEach((product, index) => {
        productList.innerHTML += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <p>Quantity: ${product.quantity}</p>

                <button onclick="deleteProduct(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value;
    const quantity = document.getElementById("productQuantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("Please fill all fields!");
        return;
    }

    if (Number(price) <= 0 || Number(quantity) < 0) {
        alert("Enter a valid price and quantity!");
        return;
    }

    const product = {
        name: name,
        price: Number(price),
        quantity: Number(quantity)
    };

    products.push(product);

    localStorage.setItem("svfProducts", JSON.stringify(products));

    displayProducts();

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productQuantity").value = "";

    alert("Product added successfully!");
}

function deleteProduct(index) {
    if (confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);

        localStorage.setItem("svfProducts", JSON.stringify(products));

        displayProducts();
    }
}

displayProducts();