//toggle mobile menu  
const menuToggle = document.getElementById("menu-togglr");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click" , () => {
    navLinks.classList.toggle("show");
});

//simple content from validation 
const contactForm = document.detElementById("contact-form");
const formstatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email =document.getElementById("email").value.trim();
    const message =document.getElementById("message").value.trim();

    if(name && email && message) {
        formStatus.textcontent = "✅ message sent successfully!";
        formStatus.style.color = "green";
        contactForm.reset();
    } else {
        formStatus.textcontent = "please fill in all fields.";
        formStatus.style.color = "red";
    }
 });