function checkPassword() {

    const password = document.getElementById("passwordInput").value;

    const result = document.getElementById("strengthResult");

    const fill = document.getElementById("strengthFill");

    let score = 0;

    if(password.length >= 8) score++;
    if(/[A-Z]/.test(password)) score++;
    if(/[a-z]/.test(password)) score++;
    if(/[0-9]/.test(password)) score++;
    if(/[^A-Za-z0-9]/.test(password)) score++;

    if(password === ""){

        result.innerHTML="Waiting for password...";

        fill.style.width="0%";

        return;

    }

    if(score<=2){

        result.innerHTML="🔴 Weak Password";

        fill.style.width="25%";

        fill.style.background="#EF4444";

    }

    else if(score==3){

        result.innerHTML="🟠 Medium Password";

        fill.style.width="50%";

        fill.style.background="#F59E0B";

    }

    else if(score==4){

        result.innerHTML="🟢 Strong Password";

        fill.style.width="75%";

        fill.style.background="#22C55E";

    }

    else{

        result.innerHTML="💙 Very Strong Password";

        fill.style.width="100%";

        fill.style.background="#00E5FF";

    }

}

function generatePassword(){

    const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(){}[]";

    let password="";

    for(let i=0;i<16;i++){

        password+=chars.charAt(Math.floor(Math.random()*chars.length));

    }

    document.getElementById("generatedPassword").value=password;

}

function copyPassword(){

    const input=document.getElementById("generatedPassword");

    if(input.value==="") return;

    navigator.clipboard.writeText(input.value);

    alert("Password copied!");
}