const $=id=>document.getElementById(id);

document.addEventListener("DOMContentLoaded",()=>{

loadLogin();

loadDashboard();

loadEquipment();

loadSystem();

});

function loadLogin(){

const loginBtn=$("loginBtn");

if(!loginBtn)return;

loginBtn.addEventListener("click",showConfirm);

$("yesBtn").addEventListener("click",login);

$("noBtn").addEventListener("click",()=>{

$("confirmWindow").style.display="none";

});

}

function showConfirm(){

$("confirmWindow").style.display="flex";

}

function login(){

$("confirmWindow").style.display="none";

const user=$("username").value.trim();

const pass=$("password").value.trim();

const status=$("status");

if(user===""){

status.textContent="ENTER USER NAME";

status.style.color="#ff5555";

return;

}

if(pass!==DATABASE.password){

status.textContent="ACCESS DENIED";

status.style.color="#ff5555";

return;

}

localStorage.setItem("marinzUser",user);

status.textContent="ACCESS GRANTED";

status.style.color="#4cff78";

setTimeout(()=>{

location.href="dashboard.html";

},800);

}

function loadDashboard(){

if(!document.querySelector(".dashboard"))return;
const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.borderColor="#ff3030";

});

card.addEventListener("mouseleave",()=>{

card.style.borderColor="rgba(255,0,0,.25)";

});

});

}

function loadEquipment(){

const hydra=$("hydraCount");

const hunter=$("hunterCount");

const project=$("projectCount");

const rainho=$("rainhoCount");

if(hydra){

hydra.textContent=

"AVAILABLE : "+DATABASE.air[0].count;

}

if(hunter){

hunter.textContent=

"AVAILABLE : "+DATABASE.air[1].count;

}

if(project){

project.textContent=

"AVAILABLE : "+DATABASE.ground[0].count;

}

if(rainho){

rainho.textContent=

"AVAILABLE : "+DATABASE.ground[1].count;

}

}

function loadSystem(){

const budget=$("budget");

const pending=$("pendingUsers");

if(!budget)return;

budget.textContent=

"$"+DATABASE.budget.toLocaleString();

if(pending){

const currentUser=

localStorage.getItem("marinzUser");
pending.textContent=

currentUser?

currentUser+" ONLINE"

:"NO REQUESTS";

}

}

window.addEventListener("pageshow",()=>{

loadEquipment();

loadSystem();

});

window.addEventListener("storage",()=>{

loadEquipment();

loadSystem();

});