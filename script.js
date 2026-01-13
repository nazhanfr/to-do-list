const addTaskBtn = document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    // Validasi input
    if (taskText === "") {
        alert("Task tidak boleh kosong!");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;
    span.className = "taskText";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Klik teks → selesai / belum selesai
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Hapus task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    taskInput.value = "";
});
