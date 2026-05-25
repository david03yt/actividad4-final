function addTask() {

    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if(taskText === "") {
        alert("Escribe una tarea");
        return;
    }

    let li = document.createElement("li");

    li.textContent = taskText;

    li.onclick = function() {
        li.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Eliminar";

    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
