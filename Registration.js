function validatedata() {
    var username = document.getElementById("username");
    var address = document.getElementById("address");
    var email = document.getElementById("email");
    var birth = document.getElementById("birth")

    var male = document.getElementById("male");
    var female = document.getElementById("female");
    var other = document.getElementById("other");

    var privacy = document.getElementById("privacy")

    if (username.value.length < 5){
        alert("Username must be atleast 5 characters");
        return false;
    }
    else if (address.value.length < 5){
        alert("Address must be atleast 5 characters");
        return false;
    }
    else if (!email.value.endsWith("@gmail.com")) {
        alert("Email must ends with @gmail.com!");
        return false;
    }
    else if (birth.value === ''){
        alert("Birth date must be filled!");
        return false;
    }
    else if (!male.checked && !female.checked && !other.checked){
        alert("Gender must be selected!");
        return false;
    }
    else if (!privacy.checked) {
        alert("Privacy term of service must be checked!");
        return false;      
    }
    else {
        alert("Form submitted successfully!");
        window.location.href = "./html.html";
        return true;
    }
}
