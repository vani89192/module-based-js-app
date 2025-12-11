import { Navbar } from "../components/navbar.js";
import { Footer } from "../components/footer.js";
import { displayTodos } from "./displayTodos.js";

document.getElementById("navbar").innerHTML = Navbar();
document.getElementById("footer").innerHTML = Footer();

// Check login
let loggedIn = localStorage.getItem("isLoggedIn");
if (!loggedIn) {
    alert("Please login first!");
    window.location.href = "login.html";
}

// Fetch Todos
async function getTodos() {
    try {
        let res = await fetch("https://jsonplaceholder.typicode.com/todos");
        let data = await res.json();
        displayTodos(data.slice(0, 20)); // first 20 todos
    } catch (err) {
        alert("Error loading todos");
    }
}

getTodos();
