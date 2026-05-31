const roles = [
    "UI/UX Designer",
    "QA Tester",
    "Frontend Developer",
    "Software Engineering Student"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect() {

    if(charIndex < roles[roleIndex].length){

        document.getElementById("typing").innerHTML +=
        roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }else{

        setTimeout(() => {

            document.getElementById("typing").innerHTML = "";

            charIndex = 0;

            roleIndex++;

            if(roleIndex >= roles.length){
                roleIndex = 0;
            }

            typeEffect();

        },1500);
    }
}

typeEffect();

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

});


function openProject(title, description){

    document.getElementById("projectTitle").innerText = title;

    document.getElementById("projectDescription").innerText =
    description;

    document.getElementById("projectModal").style.display =
    "block";
}

function closeProject(){

    document.getElementById("projectModal").style.display =
    "none";
}

// EMAILJS INITIALIZATION

emailjs.init("d9aqjuqFZNGMO_Lxk");

// CONTACT FORM

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const params = {

        from_name:
        document.getElementById("name").value,

        from_email:
        document.getElementById("email").value,

        message:
        document.getElementById("message").value

    };

    emailjs.send(
        "service_ssjzpqp",
        "template_0xnlx87",
        params
    )

    .then(function(){

        alert("Message sent successfully!");

        document
        .getElementById("contactForm")
        .reset();

    })

    .catch(function(error){

    console.log("Status:", error.status);
    console.log("Text:", error.text);
    console.log("Full Error:", error);

    alert("Failed to send message");

});

});