let tasks = [];

const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

document.getElementById("addBtn").onclick = addTask;

input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

function addTask(){

    if(input.value.trim() === "") return;

    const task = {
        text: input.value,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks(filter="all"){

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        if(filter === "active" && task.completed) return;
        if(filter === "completed" && !task.completed) return;

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }
const span = document.createElement("span");
span.textContent = task.text;

const completeBtn = document.createElement("button");
completeBtn.innerHTML = "✔";

completeBtn.onclick = function(){
    toggleTask(index);
};

const delBtn = document.createElement("button");
delBtn.innerHTML = "🗑";

delBtn.onclick = function(){
    deleteTask(index);
};

li.appendChild(span);
li.appendChild(completeBtn);
li.appendChild(delBtn);

        delBtn.onclick = function(){
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(delBtn);

        list.appendChild(li);

    });

    updateStats();
}

function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    displayTasks();
}

function filterTasks(type){
    displayTasks(type);
}

function updateStats(){

    document.getElementById("totalTasks").innerText =
    "Total: " + tasks.length;

    document.getElementById("completedTasks").innerText =
    "Completed: " + tasks.filter(task => task.completed).length;
}

displayTasks();