const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    const response = await fetch('/login', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.text();

    alert(data);

    if(data === "Login Successful"){

        localStorage.setItem("username", username);

        window.location.href = "shop.html";
    }
});