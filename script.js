// HERO IMAGE SLIDER

const hero = document.querySelector(".hero");

const images = [

"images/campus1.jpg",
"images/campus2.jpg",
"images/campus3.jpg",
"images/campus4.jpg"

];

let current = 0;

function changeBackground(){

hero.style.backgroundImage =
`url('${images[current]}')`;

hero.style.backgroundSize = "cover";
hero.style.backgroundPosition = "center";

current++;

if(current >= images.length){
current = 0;
}

}

changeBackground();

setInterval(changeBackground,4000);


// GALLERY POPUP

const galleryImages =
document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

const popup =
document.createElement("div");

popup.style.position="fixed";
popup.style.top="0";
popup.style.left="0";
popup.style.width="100%";
popup.style.height="100%";
popup.style.background="rgba(0,0,0,.9)";
popup.style.display="flex";
popup.style.justifyContent="center";
popup.style.alignItems="center";
popup.style.zIndex="9999";

popup.innerHTML=`

<img src="${img.src}"
style="
max-width:90%;
max-height:90%;
border-radius:15px;
">

`;

popup.onclick=()=>{
popup.remove();
};

document.body.appendChild(popup);

});

});


// ANIMATION ON SCROLL

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

});

const sections =
document.querySelectorAll(
".about,.course-card,.feature,.gallery-grid img"
);

sections.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition="1s";

observer.observe(item);

});


// ADMISSION FORM

const form =
document.querySelector(".admission form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert(
"Thank You!\n\nYour Admission Enquiry Submitted Successfully."
);

form.reset();

});

}


// FLOATING BUTTON EFFECT

const whatsapp =
document.querySelector(".whatsapp");

setInterval(()=>{

whatsapp.style.transform="scale(1.1)";

setTimeout(()=>{

whatsapp.style.transform="scale(1)";

},500);

},2000);