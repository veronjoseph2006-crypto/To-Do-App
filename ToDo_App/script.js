let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let taskCounter = document.getElementById("taskCounter");

loadTasks();

addBtn.addEventListener("click", function () {

    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskText);

    saveTasks();
    updateCounter();

    taskInput.value = "";

});

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addBtn.click();
    }

});

function createTask(taskText) {

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="deleteBtn">Delete</button>
    `;

    taskList.appendChild(li);

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    let deleteBtn = li.querySelector(".deleteBtn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
        updateCounter();
    });

}

function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(li) {

        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks() {

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(function(task) {

        createTask(task.text);

        let lastTask = taskList.lastChild;

        if (task.completed) {
            lastTask.classList.add("completed");
        }
        updateCounter();
    });

}
let darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
}

darkModeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
    } else {
        localStorage.setItem("darkMode", "disabled");
    }

});
function updateCounter() {

    let totalTasks = document.querySelectorAll("#taskList li").length;

    taskCounter.innerText = `Tasks: ${totalTasks}`;

}