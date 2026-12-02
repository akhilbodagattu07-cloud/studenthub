const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

addTaskButton.addEventListener("click", function () {

    const taskText = taskInput.value;

    if (taskText === "") {
        return;
    }

    const task = document.createElement("li");

    task.textContent = taskText;
    task.addEventListener("click", function () {
    task.classList.toggle("completed");
});

    taskList.appendChild(task);

    taskInput.value = "";

});
function openSubject(subjectName) {
    alert("You selected " + subjectName);
}