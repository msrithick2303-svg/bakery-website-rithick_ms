const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const username = document.querySelector("#username").value;

    const password = document.querySelector("#password").value;

    const { data, error } = await supabaseClient
        .from("users")
        .select("*")
        .eq("username", username)
        .eq("password", password);

    if(data.length > 0){

        localStorage.setItem("currentUser", username);

        alert("Login Successful");

        window.location.href = "index.html";

    } else {

        alert("Invalid Username or Password");

    }

});