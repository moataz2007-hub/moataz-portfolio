const side=document.querySelector(".side"),backdrop=document.querySelector(".backdrop"),menuBtn=document.querySelector(".menu-btn");
function setMenu(open){
  side.classList.toggle("open",open);
  backdrop.classList.toggle("open",open);
  menuBtn.setAttribute("aria-expanded",open);
  document.body.style.overflow=open?"hidden":"";
}
menuBtn.addEventListener("click",()=>setMenu(true));
document.querySelector(".close-btn").addEventListener("click",()=>setMenu(false));
backdrop.addEventListener("click",()=>setMenu(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false);});
window.addEventListener("resize",()=>{if(window.innerWidth>992)setMenu(false);});
const links=document.querySelectorAll(".links a");
links.forEach(a=>a.addEventListener("click",()=>setMenu(false)));
const spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) links.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id));
}),{rootMargin:"-40% 0px -55% 0px"});
["home","about","skills","projects","contact"].forEach(id=>spy.observe(document.getElementById(id)));
document.getElementById("year").textContent=new Date().getFullYear();
window.addEventListener("load", function(){
    document.querySelector(".left-landing").classList.add("show");
     document.querySelector(".img").classList.add("show");
    
});
const roles = ["Full-Stack Developer", "Backend Developer", "Frontend Developer"];
let i = 0;
const el = document.querySelector(".me");

setInterval(() => {
  el.classList.add("flip");

  setTimeout(() => {
    i = (i + 1) % roles.length;
    el.textContent = roles[i];
    el.classList.remove("flip");
  }, 300);

}, 4000);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".reveal").forEach((el) => {
    observer.observe(el);
});