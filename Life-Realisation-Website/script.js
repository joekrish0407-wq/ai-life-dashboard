function saveData(){

const name =
document.getElementById("name").value;

const age =
document.getElementById("age").value;

const goal =
document.getElementById("goal").value;

const mood =
document.getElementById("mood").value;

const sleep =
document.getElementById("sleep").value;

const screen =
document.getElementById("screen").value;

const income =
document.getElementById("income").value;

const skills =
document.getElementById("skills").value;

const userEmail =
localStorage.getItem("userEmail");
// SAVE LOCAL STORAGE

localStorage.setItem("name",name);

localStorage.setItem("age",age);

localStorage.setItem("goal",goal);

localStorage.setItem("mood",mood);

localStorage.setItem("sleep",sleep);

localStorage.setItem("screen",screen);

localStorage.setItem("income",income);

localStorage.setItem("skills",skills);

localStorage.setItem("name",name);

localStorage.setItem("goal",goal);

localStorage.setItem("age",age);

localStorage.setItem("mood",mood);

localStorage.setItem("sleep",sleep);

localStorage.setItem("screen",screen);
alert("Life Data Saved 🔥");

window.location.href="dashboard.html";

}
await addDoc(collection(db,"users"),{

email:userEmail,

name:name,

age:age,

goal:goal,

mood:mood,

sleep:sleep,

screen:sleep,

income:income,

skills:skills,

created:new Date()

});