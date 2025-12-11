import { Navbar } from "../components/navbar.js";
import { Footer } from "../components/footer.js";

document.getElementById("navbar").innerHTML = Navbar();
document.getElementById("footer").innerHTML = Footer();

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let savedUser = JSON.parse(localStorage.getItem("user"));

    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (savedUser && savedUser.email === email && savedUser.password === pass) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login Successful!");
        window.location.href = "todos.html";
    } else {
        alert("Invalid Credentials");
    }
});
