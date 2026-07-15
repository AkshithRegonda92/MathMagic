import { checkUser, addUser } from "./database.js";

let loginBtn = document.getElementById("login");

if (loginBtn) {
    loginBtn.addEventListener("click", login);
}

let signupBtn = document.getElementById("signup");

if (signupBtn) {
    signupBtn.addEventListener("click", signup);
}

function login() {
    let userExists = checkUser();

    if (userExists) {
        alert("Login Succesfull");
        localStorage.setItem("username", userExists.name);

        window.location.href = "dashboard.html";
    }
    else alert("Login failed Try again!");


}

function signup() {

    alert("IN SIGNUP");
    let userCreated = addUser();
    if (userCreated) { // user already exists || user created successfully
        //redirect to login page
        window.location.href = "index.html";
    }
}

function logout() {
    let contentDiv = document.getElementById("dashContent");
    contentDiv.style.filter = "blur(5px)";

    let popup = document.getElementById("popup");
    popup.style.display = "block";
}

window.logout = logout;

function closePopup(btn) {

    let contentDiv = document.getElementById("dashContent");
    contentDiv.style.filter = "blur(0px)";
    document.getElementById("popup").style.display = "none";

    if (btn.value === "1") {
        window.location.href = "index.html";
    }
}

window.closePopup = closePopup;