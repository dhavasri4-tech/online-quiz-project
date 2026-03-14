let questions = [
{question:"HTML stands for?",options:["Hyper Text Markup Language","High Text","Home Tool","Hyperlinks"],answer:"Hyper Text Markup Language"},
{question:"CSS used for?",options:["Structure","Styling","Database","Programming"],answer:"Styling"},
{question:"JS used for?",options:["Logic","Design","Server","None"],answer:"Logic"},
{question:"Which is backend language?",options:["Node.js","HTML","CSS","Bootstrap"],answer:"Node.js"},
{question:"Which tag for paragraph?",options:["<h1>","<p>","<div>","<span>"],answer:"<p>"}
];

let currentQuestion=0;
let score=0;
let time=10;
let timer;
let username="";

function startQuiz(){

username=document.getElementById("username").value;

if(username===""){
alert("Enter your name");
return;
}

document.getElementById("start-screen").style.display="none";
document.getElementById("quiz-box").style.display="block";

questions.sort(()=>Math.random()-0.5);

loadQuestion();

}

function startTimer(){

time=10;
document.getElementById("time").textContent=time;

timer=setInterval(()=>{

time--;
document.getElementById("time").textContent=time;

if(time===0){
clearInterval(timer);
nextQuestion();
}

},1000);

}

function loadQuestion(){

clearInterval(timer);

let q=questions[currentQuestion];

document.getElementById("question").textContent=q.question;

let optionsDiv=document.getElementById("options");
optionsDiv.innerHTML="";

q.options.forEach(option=>{

let btn=document.createElement("button");
btn.textContent=option;

btn.onclick=function(){

if(option===q.answer){
btn.classList.add("correct");
score++;
}
else{
btn.classList.add("wrong");
}

Array.from(optionsDiv.children).forEach(b=>b.disabled=true);

};

optionsDiv.appendChild(btn);

});

updateProgress();

startTimer();

}

function updateProgress(){

let progress=(currentQuestion/questions.length)*100;

document.getElementById("progress-bar").style.width=progress+"%";

}

document.getElementById("nextBtn").onclick=nextQuestion;

function nextQuestion(){

currentQuestion++;

if(currentQuestion<questions.length){
loadQuestion();
}
else{
showResult();
}

}

function showResult(){

document.getElementById("quiz-box").style.display="none";

document.getElementById("result").innerHTML=
"<h2>"+username+" Score: "+score+"/"+questions.length+"</h2>"+
"<button onclick='downloadCertificate()'>Download Certificate</button>";

saveLeaderboard();

}

function saveLeaderboard(){

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[];

leaderboard.push({name:username,score:score});

leaderboard.sort((a,b)=>b.score-a.score);

localStorage.setItem("leaderboard",JSON.stringify(leaderboard));

displayLeaderboard();

}

function displayLeaderboard(){

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[];

let list=document.getElementById("leaderboard");

list.innerHTML="";

leaderboard.slice(0,5).forEach(player=>{

let li=document.createElement("li");

li.textContent=player.name+" - "+player.score;

list.appendChild(li);

});

}

displayLeaderboard();

function downloadCertificate(){

let canvas=document.getElementById("certificateCanvas");
let ctx=canvas.getContext("2d");

ctx.fillStyle="white";
ctx.fillRect(0,0,800,500);

ctx.fillStyle="black";
ctx.font="40px Arial";
ctx.fillText("Certificate of Achievement",200,120);

ctx.font="30px Arial";
ctx.fillText(username,330,250);

ctx.font="20px Arial";
ctx.fillText("Completed the Advanced Online Quiz",200,320);

let link=document.createElement("a");
link.download="certificate.png";
link.href=canvas.toDataURL();
link.click();

}