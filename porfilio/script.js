// Scroll to Contact
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg");

    if (name === "" || email === "") {
        msg.textContent = "Please fill all fields!";
        msg.style.color = "red";
    } else {
        msg.textContent = "Message sent successfully!";
        msg.style.color = "green";
    }
});