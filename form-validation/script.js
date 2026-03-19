document.getElementById("myForm").addEventListener("submit", function(e) {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");

    error.textContent = "";

    // Check empty fields
    if (name === "" || email === "" || phone === "" || message === "") {
        e.preventDefault();
        error.textContent = "All fields are required!";
        return;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        e.preventDefault();
        error.textContent = "Enter a valid email!";
        return;
    }

    // Phone validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;
    if (!phone.match(phonePattern)) {
        e.preventDefault();
        error.textContent = "Enter a valid 10-digit phone number!";
        return;
    }

    alert("Form submitted successfully! ✅");
});