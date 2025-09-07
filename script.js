const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let editTodo = null;

// Function to add todo
const addTodo = () => {
  const inputText = inputBox.value.trim();
  if (inputText.length <= 0) {
    alert("You must write something in your to-do");
    return;
  }

  if (addBtn.value === "Edit") {
    editTodo.target.previousElementSibling.innerHTML = inputText;
    editLocalTodo(editTodo.target.previousElementSibling.innerHTML, inputText);
    addBtn.value = "Add";
    inputBox.value = "";
    editTodo = null;
    return;
  }

  // create li
  const li = document.createElement("li");
  const p = document.createElement("p");
  p.innerText = inputText;
  li.appendChild(p);

  // edit button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.classList.add("Btn", "editBtn");
  li.appendChild(editBtn);

  // delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Remove";
  deleteBtn.classList.add("Btn", "deleteBtn");
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
  inputBox.value = "";

  saveLocalTodos(inputText);
};

// Function to update (Edit/Delete) todo
const updateTodo = (e) => {
  if (e.target.innerHTML === "Remove") {
    todoList.removeChild(e.target.parentElement);
    deleteLocalTodos(e.target.parentElement);
  }

  if (e.target.innerHTML === "Edit") {
    inputBox.value = e.target.previousElementSibling.innerHTML;
    inputBox.focus();
    addBtn.value = "Edit";
    editTodo = e;
  }
};

// Save todo to localStorage
const saveLocalTodos = (todo) => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
};

// Get todos from localStorage
const getLocalTodos = () => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerText = todo;
    li.appendChild(p);

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("Btn", "editBtn");
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("Btn", "deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
  });
};

// Delete from localStorage
const deleteLocalTodos = (todoElement) => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

  let todoText = todoElement.children[0].innerHTML;
  let todoIndex = todos.indexOf(todoText);
  todos.splice(todoIndex, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
};

// Edit todo in localStorage
const editLocalTodo = (oldTodo, newTodo) => {
  let todos = JSON.parse(localStorage.getItem("todos"));
  let todoIndex = todos.indexOf(oldTodo);
  todos[todoIndex] = newTodo;
  localStorage.setItem("todos", JSON.stringify(todos));
};

// Event listeners
document.addEventListener("DOMContentLoaded", getLocalTodos);
addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click", updateTodo);
