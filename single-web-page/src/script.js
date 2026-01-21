let nav_section = document.querySelectorAll(".nav-section");
// console.log(nav_section);

let target_section = false ;

let length = nav_section.length ; 
// console.log(length);

nav_section.forEach((section)=>{
    section.addEventListener('click' , function(){
        
        nav_section.forEach(item => {
            item.classList.remove("nav-active");
        });
        
        section.classList.add("nav-active");
    })
})
