function addTask() {
let input = document.getElementById("taskInput");
let li = document.createElement("li");
li.textContent = input.value;
document.getElementById("taskList").appendChild(li);
input.value = "";
}

let time = 1500;
let timer;

function startTimer() {
timer = setInterval(function() {
time--;
let minutes = Math.floor(time / 60);
let seconds = time % 60;

if(seconds < 10) seconds = "0" + seconds;

document.getElementById("time").textContent = minutes + ":" + seconds;

if(time <= 0) clearInterval(timer);

}, 1000);
}

function resetTimer() {
clearInterval(timer);
time = 1500;
document.getElementById("time").textContent = "25:00";
}

function toggleDark() {
document.body.classList.toggle("dark-mode");
}
