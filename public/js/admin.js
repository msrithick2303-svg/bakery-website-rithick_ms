function addProduct(){

    const name = document.getElementById("name").value;

    const price = document.getElementById("price").value;

    const image = document.getElementById("image").value;

    const category = document.getElementById("category").value;

    fetch("/add-product", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            name: name,
            price: price,
            image: image,
            category: category

        })

    })

    .then(res => res.json())

    .then(data => {

        alert("Product Added Successfully");

        location.reload();

    });

}
