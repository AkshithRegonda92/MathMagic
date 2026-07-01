//-------------------Users data stored in local storage-------------------
let users = JSON.parse(localStorage.getItem("users")) || [
    {
        name : "Akshith Regonda",
        standard : "4",
        age : "10",
        username : "akshith",
        password : "1234"
    }
]
//----------------------Function for login-------------------------------
export function checkUser(){
    let spanUser = document.getElementById("eusername");
    let spanPass = document.getElementById("epassword");

    spanUser.textContent = "";
    spanPass.textContent = "";

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let isFound = false;
    let user = null;

    for(let i=0;i<users.length;i++){
        if(username === users[i].username){
            isFound = true;
            user = users[i];
            break;
        }
    }

    if(!isFound){
        spanUser.textContent = "Please enter a valid username";
        return user;
    }else{
        if(user.password === password) {
            return user;
        }else{
            spanPass.textContent = "Please enter the correct password";
            return null;
        }
    }
}

//--------------------------Function for creating new user---------------------------
export function addUser(){

    alert("in adduser");

    let spanName = document.getElementById("ename");
    let spanClass = document.getElementById("eclass");
    let spanAge = document.getElementById("eage");
    let spanUserName = document.getElementById("esetusername");
    let spanSetPass = document.getElementById("esetpassword");
    let spanConfirmPass = document.getElementById("econfirm");

    [spanName , spanClass , spanAge , spanUserName , spanSetPass , spanConfirmPass].forEach((espan) => {espan.textContent = "";});

    let name = document.getElementById("name").value;
    let standard = document.getElementById("standard").value;
    let age = document.getElementById("age").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    let newUser = {
        name : name,
        standard : standard,
        age : age,
        username : username,
        password : password
    }

    let isValid = true;

    if(users.some(newUser => newUser.username === username)){
        isValid = false;
        alert("User exists already. You can now login successfully!");
        return 2; //2- User already exists!
    }else{
        if(name.trim().length < 2){
            spanName.textContent = "Please enter a valid name";
            isValid = false;
        }
        if(standard < 1 || standard > 10){
            spanClass.textContent = "Please enter a valid class";
            isValid = false;
        }
        if(age < 0 || age > 15){
            spanAge.textContent = "Please enter a valid age";
            isValid = false;
        }
        if(username.trim().length < 5){
            spanUserName.textContent = "Username must consist of atleast 5 characters";
            isValid = false;
        }
        if(password !== confirm){
            spanConfirmPass.textContent = "Enter the correct password";
            isValid = false;
        }

        if(isValid){
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));
            localStorage.setItem("username", JSON.stringify(newUser.name));
            
            alert("Account created successfully. PLease login");
            return 1; //added user successfully
        }else{
            return 0; //error - account creation unsuccessfull
        }
    }
}

