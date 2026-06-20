// =============================
// EDIT ONLY THIS SECTION
// =============================

const CONFIG={

name:"DHIII !!! ❤️"

};

// =============================

document.getElementById("name").innerHTML=CONFIG.name;


// Create Stars

const stars=document.getElementById("stars");

for(let i=0;i<220;i++){

let s=document.createElement("div");

s.className="star";

let size=Math.random()*3+1;

s.style.width=size+"px";

s.style.height=size+"px";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

s.style.animationDelay=Math.random()*3+"s";

stars.appendChild(s);

}



/* ========================= */
/* CLOUDS */
/* ========================= */

const cloudBox=document.getElementById("clouds");

for(let i=0;i<6;i++){

const c=document.createElement("div");

c.className="cloud";

c.style.top=(40+i*80)+"px";

c.style.animationDuration=(35+i*6)+"s";

c.style.animationDelay=(i*4)+"s";

cloudBox.appendChild(c);

}

/* ========================= */
/* SHOOTING STARS */
/* ========================= */

setInterval(()=>{

const star=document.createElement("div");

star.className="shootingStar";

star.style.left=(70+Math.random()*25)+"vw";

star.style.top=Math.random()*220+"px";

document.getElementById("shootingStars")

.appendChild(star);

setTimeout(()=>{

star.remove();

},1300);

},3500);

/* ========================= */
/* SPARKLES */
/* ========================= */

document.addEventListener("mousemove",(e)=>{

const s=document.createElement("div");

s.className="spark";

s.style.left=e.clientX+"px";

s.style.top=e.clientY+"px";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},800);

});

/* ========================= */
/* TYPEWRITER INTRO */
/* ========================= */

const story=[

"Today is not just another day...",

"It is the celebration of someone very special...",

"Someone who filled our lives with smiles...",

"Let's unlock beautiful memories together ❤️"

];

const letterMessage = 
`Happy 23rd Birthday Dhiii !!

On this special day, I wish you a lot of happiness, success, good health & countless beautiful moments.
May all your dreams come true⭐. 
May Lord Anjaneyar's divine grace always be with you, guiding, protecting, and blessing you with strength, success, continuous growth, and remarkable achievements throughout your life.
We had a great moments and countless memories together - Summer Camp, Tree cafe, beach, movie outings and trampoline park. Every moment we spent together was truly special and will always be cherished. Throughout the Summer Camp, you had put in lots of efforts to organize and manage every single activity with dedication and care. Your ability to take initiative and lead with responsibility is one of the qualities that truly makes you an exceptional person. You have always followed the path of Ammaji and applied her teachings in every aspect of your life.
Managing your studies, institute classes, organizing events, and still finding time for your family and friends reflects your exceptional dedication making you a genuine all-rounder. The title of Sakalakalavalli given to you is not just a word—it is a well-deserved recognition of who you are. ✨

Enjoy your day✨
Always be Happy, keep Smiling, Have lots & lots of masala popcorns 🍿🍿😋
`;

function typeWriter(text,element,callback){

element.innerHTML="";

let i=0;

const timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

if(callback) callback();

}

},35);

}

function startStory(){

document.querySelector(".hero").style.display="none";

document.getElementById("intro").style.display="flex";

const title=document.getElementById("introTitle");

const text=document.getElementById("introText");

title.innerHTML="✨ A Little Story";

let scene=0;

function nextScene(){

typeWriter(

story[scene],

text,

()=>{

setTimeout(()=>{

scene++;

if(scene<story.length){

nextScene();

}else{

setTimeout(()=>{

/* Balloon Scene starts in Part 3 */
startBalloons();

},1200);

}

},1200);

}

);

}

nextScene();

}

document.getElementById("startBtn").onclick=()=>{

const music=document.getElementById("music");

music.volume=0;

music.play();

let fade=setInterval(()=>{

if(music.volume<0.95){

music.volume+=0.05;

}else{

clearInterval(fade);

}

},150);

startStory();

};

/* ========================= */
/* MEMORIES */
/* ========================= */

const memories=[

{
image:"images/photo1.jpg",
title:"Childhood 👶",
message:"Have a look at your childhood photo. From these tiny little steps to the amazing person you've become today, every phase has been beautiful to watch."
},

{
image:"images/photo2.jpeg",
title:"Mini version of Ammaji",
message:"You are a proud grand-daughter for Ammaji🌸 Every action you take, your ability to think out of the box, your caring nature, dedication and exceptional leadership qualities make you a true replica of Ammaji, beautifully reflecting her values and teachings in every aspect of your life. "
},

{
image:"images/photo3.jpeg",
title:"Home is Family ❤️",
message:"A loving family is life's greatest blessing, and seeing all of you together always brings warmth to my heart. May your home always be filled with happiness, love, and countless reasons to celebrate. 🏡"
},

{
image:"images/photo4.jpeg",
title:"Anjaneyar 🙏",
message:"Seeing you portray Lord Hanuman with such devotion, confidence and outstanding expressions was truly amazing. May Hanuman Ji always bless you with strength, courage and wisdom throughout your life. 🚩"
},

{
image:"images/photo5.jpeg",
title:"Keep Smiling ✨😊",
message:"Your smile has a beautiful way of spreading happiness to everyone around you. May your life always be filled with countless reasons to smile and endless moments to cherish."
},

{
image:"images/photo6.jpeg",
title:"Classical Dancer",
message:"Every movement reflects your dedication, discipline, and elegance. May your passion for Bharatanatyam continue to shine and take you to even greater heights.🌸"
},

{
image:"images/photo7.jpeg",
title:"Beautiful School Memories 🎒",
message:"School wasn't just about books—it was where friendships were made, dreams began, and countless memories were created. These moments will always remain close to your heart. 📚✨"
},

{
image:"images/photo8.jpeg",
title:"Proud of You 🌟",
message:"Securing the First Rank in the University of Madras is always a proud moment for us. Your hard work, determination, and dedication have truly paid off. Keep believing in yourself—this is only the beginning of many more successes. 🎉👏"
},

{
image:"images/photo9.jpeg",
title:"Little Moments, Big Memories 🌿",
message:"Some of the happiest memories are the ones filled with cousins, laughter, and unforgettable moments. Tree Top Cafe outing - 20th May 2026"
},

{
image:"images/photo10.jpeg",
title:"Another Wonderful Year 🎉",
message:"Have a glimpse of your previous birthday celebration. May this new year of your life bring endless happiness, good health, success, and dreams coming true. Happy Birthday! ❤️🎂"
}

];

let unlocked=0;

const colors=[

"#ff4d6d",
"#ffd166",
"#4cc9f0",
"#90be6d",
"#c77dff",
"#fb8500"

];

function startBalloons(){

document.getElementById("intro").style.display="none";

document.getElementById("balloonScene").style.display="block";

const area=document.getElementById("balloonArea");

area.innerHTML="";

memories.forEach((memory,index)=>{

let b=document.createElement("div");

b.className="balloon";

b.style.background=

colors[index%colors.length];

b.style.left=

10+Math.random()*80+"%";

b.style.top=

15+Math.random()*65+"%";

b.onclick=function(){

b.style.transform="scale(2)";

b.style.opacity=0;

setTimeout(()=>{

b.remove();

},250);

unlocked++;

document.getElementById("score").innerHTML=

unlocked;

showMemory(memory);

};

area.appendChild(b);

});

}

function showMemory(memory){

document.getElementById("memoryPopup")

.style.display="flex";

document.getElementById("memoryImage").src=

memory.image;

document.getElementById("memoryTitle").innerHTML=

memory.title;

document.getElementById("memoryMessage").innerHTML=

memory.message;

}

document.getElementById("nextBtn").onclick=function(){

console.log("Continue clicked");
document.getElementById("memoryPopup").style.display="none";

if(unlocked===memories.length){

openGallery();

}

}

/* ========================= */
/* GALLERY */
/* ========================= */

function openGallery(){

document.getElementById("balloonScene").style.display="none";

document.getElementById("galleryScene").style.display="block";

const grid=document.getElementById("galleryGrid");

grid.innerHTML="";

memories.forEach(memory=>{

let card=document.createElement("div");

card.className="photo";

card.innerHTML=

`<img src="${memory.image}">
<h3>${memory.title}</h3>`;

grid.appendChild(card);

});

}

/* ========================= */

document.getElementById("galleryNext").onclick=()=>{

document.getElementById("galleryScene").style.display="none";

document.getElementById("giftScene").style.display="flex";

};

/* ========================= */
/* GIFTS */
/* ========================= */

const luckyGift=2;

document.querySelectorAll(".giftBox").forEach(box=>{

box.onclick=()=>{

const id=Number(box.dataset.id);

if(id===luckyGift){

box.style.boxShadow="0 0 60px gold";

box.style.transform="scale(1.15)";

setTimeout(()=>{

/* Letter Scene */
document.getElementById("giftScene").style.display="none";

document.getElementById("letterScene").style.display="flex";

},1200);

}

else{

box.classList.add("shake");

setTimeout(()=>{

box.classList.remove("shake");

},400);

}

};

});

/* ========================= */
/* LETTER */
/* ========================= */

document.getElementById("envelope").onclick=()=>{

document.querySelector(".env-top").style.transform="rotateX(180deg)";

setTimeout(()=>{

document.getElementById("letterPaper").style.display="block";
typeLetter();

},700);

};

document.getElementById("letterNext").onclick=()=>{

document.getElementById("letterScene").style.display="none";

document.getElementById("cakeScene").style.display="flex";

};

/* ========================= */
/* CAKE */
/* ========================= */

document.getElementById("blowCandles").onclick=()=>{

document.querySelectorAll(".flame").forEach(f=>{

f.style.display="none";

});

setTimeout(()=>{

// Fireworks begin in Part 6
//startFinalScene();
document.getElementById("cakeScene").style.display="none";

document.getElementById("surpriseScene").style.display="flex";

},1200);

};

/* ========================= */
/* FINAL */
/* ========================= */

const slides=[

"images/photo1.jpg",

"images/photo2.jpeg",

"images/photo3.jpeg",

"images/photo4.jpeg",

"images/photo5.jpeg",

"images/photo6.jpeg",

"images/photo7.jpeg",

"images/photo8.jpeg",

"images/photo9.jpeg",

"images/photo10.jpeg"

];

let slide=0;

function startFinalScene(){

document.getElementById("cakeScene").style.display="none";

document.getElementById("finalScene").style.display="flex";

document.getElementById("finalName").innerHTML=

CONFIG.name;

setInterval(()=>{

slide++;

if(slide>=slides.length)

slide=0;

document.getElementById("slideImage").src=

slides[slide];

},2500);

launchFireworks();

}

function launchFireworks(){

const canvas=

document.getElementById("fireworks");

const ctx=

canvas.getContext("2d");

canvas.width=

window.innerWidth;

canvas.height=

window.innerHeight;

setInterval(()=>{

let x=

Math.random()*canvas.width;

let y=

Math.random()*canvas.height*.5;

for(let i=0;i<80;i++){

ctx.beginPath();

ctx.arc(

x+Math.random()*120-60,

y+Math.random()*120-60,

2,

0,

Math.PI*2

);

ctx.fillStyle=

`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

}

setTimeout(()=>{

ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);

},900);

},1200);

}

const noBtn=document.getElementById("noBtn");

const funny=document.getElementById("funnyText");

let attempts=0;

const msgs=[

"😂 Nice try!",

"Still trying?",

"You'll never catch me! 😜",

"Click YES instead 😁",

"Almost... Nope! 😂"

];

noBtn.addEventListener("mouseenter",()=>{

attempts++;

funny.innerHTML=msgs[(attempts-1)%msgs.length];

const x=Math.random()*450;

const y=Math.random()*150;

noBtn.style.left=x+"px";

noBtn.style.top=y+"px";

});
document.getElementById("yesBtn").onclick = () => {

    document.getElementById("surpriseScene").style.display = "none";

    document.getElementById("photoReveal").style.display = "flex";

    // Pause background music
    document.getElementById("music").pause();

    // Play secret music
    const secret = document.getElementById("secretMusic");
    secret.currentTime = 0;
    secret.play();

    setTimeout(() => {

        document.getElementById("photoReveal").style.display = "none";

        secret.pause();

        document.getElementById("music").play();

        startFinalScene();

    }, 24000);

};

function typeLetter(){

let i = 0;

const text = document.getElementById("letterContent");

text.innerHTML = "";

const timer = setInterval(()=>{

text.innerHTML += letterMessage.charAt(i);

i++;

if(i >= letterMessage.length){

clearInterval(timer);

}

},35);

}