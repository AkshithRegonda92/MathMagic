import { checkUser , addUser } from "./database.js";

let loginBtn = document.getElementById("login");

if(loginBtn){
    loginBtn.addEventListener("click",login);
}

let signupBtn = document.getElementById("signup");

if(signupBtn){
    signupBtn.addEventListener("click",signup);
}

function login(){
    let userExists = checkUser();

    if(userExists){
        alert("Login Succesfull");
        localStorage.setItem("username",userExists.name);

        window.location.href = "dashboard.html";
    }
    else alert("Login failed Try again!");

    
}

function signup(){

    alert("IN SIGNUP");
    let userCreated = addUser();
    if(userCreated){ // user already exists || user created successfully
        //redirect to login page
        window.location.href = "index.html";
    }
}