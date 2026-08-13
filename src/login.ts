const LOGIN_URL = "http://localhost:3000/user";

async function login(event: Event): Promise<void> {
    event.preventDefault();

    const uname = (document.getElementById("username") as HTMLInputElement).value.trim();
    const pass = (document.getElementById("password") as HTMLInputElement).value.trim();

 
    if (uname === "" || pass === "") {
        alert("Please fill out this field");
        return; 
        }

   
    const res = await fetch(`${LOGIN_URL}?username=${uname}&password=${pass}`);
    const data = await res.json();

    if (data.length > 0) {
        alert("Login successful!");
        window.location.href = "crud.html";
    } else {
        alert("Incorrect username or password!");
    }
}


(window as any).login = login;
