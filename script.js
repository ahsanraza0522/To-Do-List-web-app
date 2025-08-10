const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="tick"></div>
        <span>${taskText}</span>
        <button class="delete-btn">&times;</button>
    `;

    const tickBtn = li.querySelector(".tick");
    tickBtn.addEventListener("click", function() {
        li.classList.toggle("completed");
        tickBtn.innerHTML = li.classList.contains("completed") ? "✔" : "";
    });

    li.querySelector(".delete-btn").addEventListener("click", function() {
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
}

