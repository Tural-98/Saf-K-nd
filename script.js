/* ===========================
   SAF KƏND PREMIUM JS
=========================== */

// =======================
// LOADER
// =======================

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

},600);

});


// =======================
// MOBILE MENU
// =======================

const menu = document.querySelector(".menu");

const nav = document.querySelector("nav");

menu.addEventListener("click",()=>{

nav.classList.toggle("show");

});


// =======================
// HEADER EFFECT
// =======================

window.addEventListener("scroll",()=>{

const header = document.querySelector("header");

if(window.scrollY > 50){

header.style.background="rgba(255,255,255,.95)";

header.style.boxShadow="0 10px 25px rgba(0,0,0,.12)";

}

else{

header.style.background="rgba(255,255,255,.75)";

header.style.boxShadow="none";

}

});


// =======================
// SCROLL REVEAL
// =======================

const reveal = document.querySelectorAll(".card,.about,.contact,.hero-content");

function revealItems(){

const windowHeight = window.innerHeight;

reveal.forEach(item=>{

const top = item.getBoundingClientRect().top;

if(top < windowHeight-120){

item.style.opacity="1";

item.style.transform="translateY(0px)";

}

});

}

reveal.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(80px)";

item.style.transition="all .8s ease";

});

window.addEventListener("scroll",revealItems);

revealItems();


// =======================
// ACTIVE MENU
// =======================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// =======================
// FLOAT BUTTON EFFECT
// =======================

const phone=document.querySelector(".phone-fixed");

const whatsapp=document.querySelector(".wp-fixed");

setInterval(()=>{

phone.style.transform="scale(1.08)";

whatsapp.style.transform="scale(1.08)";

setTimeout(()=>{

phone.style.transform="scale(1)";

whatsapp.style.transform="scale(1)";

},500);

},2500);


// =======================
// SMOOTH SCROLL
// =======================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// =======================
// HERO TEXT ANIMATION
// =======================

const heroTitle=document.querySelector(".hero-content h1");

heroTitle.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:1200,

fill:"forwards"

});


// =======================
// CARD HOVER EFFECT
// =======================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

card.style.background=`radial-gradient(circle at ${x}px ${y}px,#ffffff,#f4fff2)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#fff";

});

});


// =======================
// CURRENT YEAR
// =======================

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" Saf Kənd • Bütün hüquqlar qorunur.";

}

console.log("🌿 Saf Kənd Premium uğurla yükləndi."); 