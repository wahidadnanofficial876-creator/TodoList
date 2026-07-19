let todoList = [];

//selecting DOM elements
const inputBox = document.getElementById('Todo-Input');
const addBtn = document.getElementById('Todo-Button');
const todoTasks = document.getElementById('Todo-Tasks');

//adding event
addBtn.addEventListener('click',
    () => {

        let taskText = inputBox.value;

        let tasks = {
            text: taskText,
            completed: false
        };

        todoList.push(tasks);
        todoTasks.style.display='block';
        displayTasks();

        inputBox.value = "";
    }
);

//displaying tasks
function displayTasks()
{
    todoTasks.innerHTML = "";

    todoList.forEach(tasks => {

        const li = document.createElement("li");

        const sp = document.createElement("span");
        sp.textContent = tasks.text;

        const btnDiv = document.createElement("div");
        btnDiv.className = "buttons";

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        btnDiv.append(editBtn, deleteBtn);

        li.append(sp, btnDiv);

        todoTasks.append(li);

    });
}