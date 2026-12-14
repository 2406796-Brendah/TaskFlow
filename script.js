
// TASKFLOW JAVASCRIPT

// GET HTML ELEMENTS
const taskinput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const pendingTasks = document.getElementById("pending-tasks");

// LOAD SAVED TASKS
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


// ADD TASK
function addTask() {
    const taskText = taskinput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false
    });

    taskinput.value = "";

    displayTasks();
}


// DISPLAY TASKS
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(function(task) {
            return !task.completed;
        });
    }

    else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed;
        });
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p class='empty-message'>No tasks here yet. You're all caught up! 🎉🥳</p>"
    }

    filteredTasks.forEach(function(task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        const taskName = document.createElement("span");
        taskName.textContent = task.text;

        taskName.style.textDecoration =
            task.completed ? "line-through" : "none";

        const completeBtn = document.createElement("button");

        completeBtn.textContent =
            task.completed ? "Undo" : "Complete";

        completeBtn.onclick = function() {
            completeTask(task.id);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            deleteTask(task.id);
        };

        taskItem.appendChild(taskName);
        taskItem.appendChild(completeBtn);
        taskItem.appendChild(deleteBtn);

        taskList.appendChild(taskItem);
    });

    // SAVE TASKS
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // UPDATE STATISTICS
    updateStatistics();
}


// FILTER TASKS
function filterTasks(filter, button) {
    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(function(btn){
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayTasks();
}


// COMPLETE OR UNDO TASK
function completeTask(id) {
    tasks.forEach(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }
    });

    displayTasks();
}


// DELETE TASK
function deleteTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}


// UPDATE STATISTICS
function updateStatistics() {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = total - completed;
}


// ADD BUTTON EVENT
addTaskBtn.addEventListener("click", addTask);


// ENTER KEY EVENT
taskinput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


// DISPLAY SAVED TASKS WHEN PAGE LOADS
displayTasks();

// SIDEBAR NAVIGATION
function setActiveNav(event, link) {
    event.preventDefault();

    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(function(item) {
        item.classList.remove("active");
    });

    link.classList.add("active");
}

// DELETE TASK
function deleteTask(id) {

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}