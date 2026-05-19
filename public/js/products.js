const productContainer = document.getElementById("product-container");

async function loadProducts() {

    const { data: products, error } = await supabaseClient
        .from("products")
        .select("*");

    if(error){

        console.log(error);
        return;

    }

    displayProducts(products);

    // CATEGORY FILTER
    const categoryButtons = document.querySelectorAll(".category-tab");

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;

            if(category === "all"){

                displayProducts(products);

            } else {

                const filteredProducts = products.filter(product =>
                    product.category.toLowerCase() === category.toLowerCase()
                );

                displayProducts(filteredProducts);

            }

        });

    });

    // SEARCH FILTER
    const searchInput = document.getElementById("search-input");

    if(searchInput){

        searchInput.addEventListener("input", () => {

            const searchValue = searchInput.value.toLowerCase();

            const filteredProducts = products.filter(product =>

                product.name.toLowerCase().includes(searchValue)

            );

            displayProducts(filteredProducts);

        });

    }

}

loadProducts();



// DISPLAY PRODUCTS
function displayProducts(products){

    productContainer.innerHTML = "";

    products.forEach(product => {

        productContainer.innerHTML += `

        <article class="product-card">

            <img src="${product.image}" alt="${product.name}" />

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <span class="price">
                    ₹${product.price}
                </span>

                <button
                    class="btn btn-add-cart"
                    onclick='addToCart(${JSON.stringify(product)})'>

                    Add to Cart

                </button>

            </div>

        </article>

        `;

    });

}

// ADD TO CART
async function addToCart(product){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    const { error } = await supabaseClient
    .from("cart")
    .insert([

        {
            username: localStorage.getItem("currentUser"),
            product_name: product.name,
            price: product.price,
            quantity: 1
        }

    ]);

if(error){

    console.log(error);

}

    alert(product.name + " added to cart");

}