document.querySelector("form").addEventListener("submit", function(e){

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if(username === ""){
        alert("Username cannot be empty");
        e.preventDefault();
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        alert("Enter a valid email address");
        e.preventDefault();
        return;
    }

    let phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
        alert("Phone number must be 10 digits");
        e.preventDefault();
        return;
    }

    if(message.length < 5){
        alert("Message must be at least 5 characters");
        e.preventDefault();
        return;
    }

    alert("Form submitted successfully!");
    e.preventDefault();
    document.querySelector("form").reset();
});