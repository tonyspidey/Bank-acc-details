const LOGIN_URL = "http://localhost:3000/user";
async function login(event) {
    event.preventDefault();
    const uname = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (uname === "" || pass === "") {
        alert("Please fill out this field");
        return; 
    }
  
    const res = await fetch(`${LOGIN_URL}?username=${uname}&password=${pass}`);
    const data = await res.json();
    if (data.length > 0) {
        alert("Login successful!");
        window.location.href = "crud.html";
    }
    else {
        alert("Incorrect username or password!");
    }
}

window.login = login;
