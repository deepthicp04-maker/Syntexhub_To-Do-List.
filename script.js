let taskList = document.getElementById("taskList");

function addTask() {
    let input = document.getElementById("taskInput");

    if(input.value === "") return;

    let li = document.createElement("li");
    li.textContent = input.value;

    li.onclick = function(){
        li.classList.toggle("completed");
        saveTasks();
    };

    let btn = document.createElement("button");
    btn.textContent = "❌";

    btn.onclick = function(){
        li.remove();
        saveTasks();
    };

    li.appendChild(btn);
    taskList.appendChild(li);

    input.value="";
    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

window.onload=function(){
    taskList.innerHTML=localStorage.getItem("tasks") || "";
}