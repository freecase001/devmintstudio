// Navbar background on scroll
window.addEventListener("scroll", function(){
    const header = document.getElementById("navbar");
    header.classList.toggle("scrolled", window.scrollY > 50);
});

// Scroll reveal animation
function reveal(){
    const reveals = document.querySelectorAll(".reveal");

    for(let i = 0; i < reveals.length; i++){
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if(elementTop < windowHeight - elementVisible){
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);