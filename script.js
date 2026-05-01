let resumes = [
{
id:1,
name:"Aarav Sharma",
role:"Developer",
skills:"HTML CSS JS React",
edu:"B.Tech Computer Science",
proj:"E-commerce Website",
photo:"https://i.pravatar.cc/150?img=12"
},
{
id:2,
name:"Priya Verma",
role:"Analyst",
skills:"Python SQL Excel",
edu:"M.Sc Statistics",
proj:"Data Dashboard",
photo:"https://i.pravatar.cc/150?img=32"
},
{
id:3,
name:"Sneha Gupta",
role:"Designer",
skills:"Figma UI UX Adobe XD",
edu:"B.Des",
proj:"Mobile App UI",
photo:"https://i.pravatar.cc/150?img=47"
},
{
id:4,
name:"Rohan Mehta",
role:"Manager",
skills:"Leadership Agile Communication",
edu:"MBA",
proj:"Team Management System",
photo:"https://i.pravatar.cc/150?img=5"
},
{
id:5,
name:"Ananya Singh",
role:"Developer",
skills:"Node.js MongoDB Express",
edu:"B.Tech IT",
proj:"Chat Application",
photo:"https://i.pravatar.cc/150?img=25"
},
{
id:6,
name:"Vikram Patel",
role:"Analyst",
skills:"R PowerBI Data Analysis",
edu:"M.Sc Data Science",
proj:"Market Research Report",
photo:"https://i.pravatar.cc/150?img=15"
},
{
id:7,
name:"Kavya Nair",
role:"Designer",
skills:"Photoshop Illustrator Branding",
edu:"B.Des Visual Communication",
proj:"Brand Identity Design",
photo:"https://i.pravatar.cc/150?img=44"
},
{
id:8,
name:"Aditya Rao",
role:"Manager",
skills:"Project Planning Scrum Risk Management",
edu:"MBA Operations",
proj:"Product Launch Strategy",
photo:"https://i.pravatar.cc/150?img=18"
},
{
id:9,
name:"Isha Kapoor",
role:"Developer",
skills:"Vue.js Django REST API",
edu:"B.Tech CS",
proj:"Social Media App",
photo:"https://i.pravatar.cc/150?img=22"
},
{
id:10,
name:"Arjun Das",
role:"Analyst",
skills:"SAS SPSS Excel Reporting",
edu:"M.Sc Economics",
proj:"Business Analysis Report",
photo:"https://i.pravatar.cc/150?img=9"
}
];
let saved=[];

/* SHOW PAGES */
function show(id){

document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");

if(id==="home") render();
if(id==="saved") showSaved();
}

/* HOME LIST */
function render(){
let c=document.getElementById("list");
c.innerHTML="";

resumes.forEach(r=>{
c.innerHTML+=`
<div class="card">

<img src="${r.photo}" class="avatar">

<h3>${r.name}</h3>
<p>${r.role}</p>

<button onclick="saveResume(${r.id})">⭐ Save</button>

</div>`;
});

document.getElementById("stats").innerHTML=
`📄 ${resumes.length} resumes | ⭐ ${saved.length} saved`;
}
/* PROFILE FIX ✔ */
function openProfile(id){
let r=resumes.find(x=>x.id===id);

show("profile");

document.getElementById("profileBox").innerHTML=`
<div class="box">

<img src="${r.photo}" class="bigAvatar">

<h2>${r.name}</h2>
<p><b>Role:</b> ${r.role}</p>
<p><b>Skills:</b> ${r.skills}</p>
<p><b>Education:</b> ${r.edu}</p>
<p><b>Projects:</b> ${r.proj}</p>

</div>`;
}

/* ADD */
function add(){
resumes.push({
id:Date.now(),
name:name.value,
role:role.value,
skills:skills.value,
edu:edu.value,
proj:proj.value,
email:email.value,
phone:phone.value,
location:location.value,
github:github.value,
linkedin:linkedin.value,
experience:experience.value
});

show("home");
}

/* SAVED (simple) */
function showSaved(){

let c=document.getElementById("savedBox");
c.innerHTML="";

if(saved.length===0){
c.innerHTML="<p>No saved resumes yet ⭐</p>";
return;
}

saved.forEach(id=>{
let r=resumes.find(x=>x.id===id);

if(r){
c.innerHTML+=`
<div class="card" onclick="openProfile(${r.id})">

<img src="${r.photo}" class="avatar">

<h3>${r.name}</h3>
<p>${r.role}</p>

<button onclick="event.stopPropagation(); openProfile(${r.id})">
View
</button>

</div>`;
}
});
}

/* DARK MODE */
function toggleDark(){
document.body.classList.toggle("dark");
}

/* SEARCH */
search.oninput=(e)=>{
let v=e.target.value.toLowerCase();
let filtered=resumes.filter(r=>r.name.toLowerCase().includes(v));

let c=document.getElementById("list");
c.innerHTML="";

filtered.forEach(r=>{
c.innerHTML+=`
<div class="card" onclick="openProfile(${r.id})">
<h3>${r.name}</h3>
<p>${r.role}</p>
</div>`;
});
};

/* FILTER */
filter.onchange=(e)=>{
if(e.target.value==="all") render();
else{
let filtered=resumes.filter(r=>r.role===e.target.value);
let c=document.getElementById("list");
c.innerHTML="";
filtered.forEach(r=>{
c.innerHTML+=`
<div class="card" onclick="openProfile(${r.id})">
<h3>${r.name}</h3>
<p>${r.role}</p>
</div>`;
});
}
};

/* INIT */
render();
function saveResume(id){

// check duplicate
if(!saved.includes(id)){
saved.push(id);

// store in browser memory
localStorage.setItem("saved", JSON.stringify(saved));

alert("Resume Saved ⭐");
}

// refresh stats + UI
render();
}
document.querySelectorAll(".card").forEach(card=>{
card.addEventListener("mouseenter",()=>{
card.style.transform="translateY(-6px) scale(1.02)";
});

card.addEventListener("mouseleave",()=>{
card.style.transform="translateY(0) scale(1)";
});
});