const registerForm = document.querySelector("form");

registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const username = document.querySelector("#username").value;

    const password = document.querySelector("#password").value;

    const { error } = await supabaseClient
        .from("users")
        .insert([

            {
                username: username,
                password: password
            }

        ]);

    if(error){

        alert("User already exists");

    } else {

        alert("Registration Successful");

        window.location.href = "login.html";

    }

});