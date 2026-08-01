const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todoId = 0;

function createTodoElement(text) {
  const item = document.createElement("li");
  item.className = "todo-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = `todo-${todoId++}`;
  checkbox.className = "todo-checkbox";

  const label = document.createElement("label");
  label.htmlFor = checkbox.id;
  label.textContent = text;
  label.className = "todo-text";

  checkbox.addEventListener("change", () => {
    item.classList.toggle("completed", checkbox.checked);
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => {
    item.remove();
  });

  item.append(checkbox, label, deleteButton);
  return item;
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  const todoItem = createTodoElement(text);
  todoList.appendChild(todoItem);
  todoInput.value = "";
  todoInput.focus();
});
