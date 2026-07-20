let todoList = [];

//selecting DOM elements
const inputBox = document.getElementById("Todo-Input");
const addBtn = document.getElementById("Todo-Button");
const todoTasks = document.getElementById("Todo-Tasks");

//adding event
addBtn.addEventListener("click", () => {
  let taskText = inputBox.value.trim();

  let tasks = {
    id:todoList.length+1,
    text: taskText,
    completed: false,
  };

  todoList.push(tasks);
  todoTasks.style.display = "block";

  displayTasks();

  inputBox.value = "";
});

function displayTasks() {
    todoTasks.innerHTML = "";
  
    todoList.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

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
        deleteBtn.addEventListener('click',(e)=>
        {
          todoList=todoList.filter(items=>items.id!==task.id);
          li.remove();
        })
          
    });
    
}
