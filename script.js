
document.getElementById("contactForm").addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name==="" || email==="" || message===""){
        alert("⚠️ Please fill all fields.");
    } else {
        alert("📩 Message Sent Successfully!");
    }
});


function toggleTheme(){
    document.body.classList.toggle("light");
}


const elements = document.querySelectorAll('.fade-in');
function checkScroll(){
    elements.forEach(element=>{
        const position = element.getBoundingClientRect().top;
        if(position < window.innerHeight - 100){
            element.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', checkScroll);
checkScroll();