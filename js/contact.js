const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const message=document.getElementById("formMessage");

message.innerHTML="✅ Thank you! Your message has been sent successfully.";

message.style.color="#22C55E";

form.reset();

});

}