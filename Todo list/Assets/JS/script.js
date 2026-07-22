let todoList = JSON.parse(localStorage.getItem("todoList")) || [];
let editId = null;

const inputBox = document.getElementById("Todo-Input");
const addBtn = document.getElementById("Todo-Button");
const todoTasks = document.getElementById("Todo-Tasks");
const editPanel = document.getElementById("Edit-container");
const saveBtn = document.getElementById("Save-button");
const editInput = document.getElementById("Edit-Task");

addBtn.addEventListener("click", () => {
  let taskText = inputBox.value.trim();

  if (taskText === "") {
    alert("Enter Tasks");
    return;
  }

  let tasks = {
    id: todoList.length + 1,
    text: taskText,
    completed: false,
  };

  todoList.push(tasks);
  saveToLocalStorage();
  todoTasks.style.display = "block";

  displayTasks();

  inputBox.value = "";
});

saveBtn.addEventListener("click", () => {
  let editTasks = editInput.value.trim();

  let task = todoList.find((item) => item.id === editId);

  if (task) {
    task.text = editTasks;
    saveToLocalStorage();
  }

  editPanel.style.display = "none";
  editInput.value = "";
  editId = null;

  displayTasks();
});

function displayTasks() {
  todoTasks.innerHTML = "";

  todoList.forEach((task) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed");
    }
    span.addEventListener("click", () => {
      task.completed = !task.completed;
      span.classList.toggle("completed");
      saveToLocalStorage();
    });
    const buttons = document.createElement("div");
    buttons.className = "buttons";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    buttons.append(editBtn, deleteBtn);
    li.append(span, buttons);

    todoTasks.appendChild(li);

    deleteBtn.addEventListener("click", () => {
      todoList = todoList.filter((items) => items.id !== task.id);
      saveToLocalStorage();
      displayTasks();
      
    });

    editBtn.addEventListener("click", () => {
      editPanel.style.display = "flex";
      editInput.value = task.text;
      editId = task.id;
    });
  });
}
function saveToLocalStorage() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}
if (todoList.length > 0) {
  todoTasks.style.display = "block";
}

displayTasks();