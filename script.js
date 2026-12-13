

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

const emptyMessage = document.getElementById("emptyMessage");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter-btn");




let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";




function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}




function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });


    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        

        const content = document.createElement("div");

        content.className = "task-content";


        

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.dataset.id = task.id;


       

        const span = document.createElement("span");

        span.className = "task-text";

        span.textContent = task.text;


        content.appendChild(checkbox);
        content.appendChild(span);


       

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.dataset.id = task.id;


        li.appendChild(content);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


  

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;

    pendingCount.textContent = pending;

    completedCount.textContent = completed;


   

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

}




function addTask(event) {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

}




taskForm.addEventListener("submit", addTask);




taskList.addEventListener("click", function(event) {

    const id = event.target.dataset.id;

    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        displayTasks();

    }

});




taskList.addEventListener("change", function(event) {

    if (event.target.type === "checkbox") {

        const id = event.target.dataset.id;

        tasks = tasks.map(function(task) {

            if (task.id === id) {
                task.completed = event.target.checked;
            }

            return task;

        });

        saveTasks();

        displayTasks();

    }

});




filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();

    });

});




clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    displayTasks();

});




displayTasks();