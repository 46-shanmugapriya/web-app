function showMessage(){

    let name = document.getElementById("nameInput").value;

    if(name === ""){
        document.getElementById("result").innerText = "Please enter your name!";
    } else {
        document.getElementById("result").innerText = "Hello " + name + "! Welcome to the web app.";
    }

}