const form = document.querySelector("[data-todo-form]");
const list = document.querySelector("[data-todo-list]");
const message = document.querySelector("[data-message]");

let todos = loadTodos();

renderTodos();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const title = String(formData.get("title")).trim();

  if (!title) {
    message.textContent = "Please enter a task.";
    return;
  }

  todos = [
    ...todos,
    {
      id: crypto.randomUUID(),
      title,
      completed: false,
    },
  ];

  saveTodos();
  renderTodos();
  form.reset();
  message.textContent = "Task added.";
});

list.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete]");
  const toggleButton = event.target.closest("[data-toggle]");

  if (deleteButton) {
    todos = todos.filter((todo) => todo.id !== deleteButton.dataset.delete);
    saveTodos();
    renderTodos();
    message.textContent = "Task deleted.";
  }

  if (toggleButton) {
    todos = todos.map((todo) => {
      if (todo.id !== toggleButton.dataset.toggle) {
        return todo;
      }

      return {
        ...todo,
        completed: !todo.completed,
      };
    });

    saveTodos();
    renderTodos();
  }
});

function renderTodos() {
  list.replaceChildren();

  if (!todos.length) {
    const item = document.createElement("li");
    item.textContent = "No tasks yet.";
    list.append(item);
    return;
  }

  for (const todo of todos) {
    const item = document.createElement("li");
    const title = document.createElement("span");
    const toggleButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    title.textContent = todo.completed ? `${todo.title} (done)` : todo.title;
    toggleButton.type = "button";
    toggleButton.textContent = todo.completed ? "Mark active" : "Mark done";
    toggleButton.dataset.toggle = todo.id;
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.delete = todo.id;

    item.append(title, " ", toggleButton, " ", deleteButton);
    list.append(item);
  }
}

function loadTodos() {
  const savedTodos = localStorage.getItem("todos");

  if (!savedTodos) {
    return [];
  }

  try {
    return JSON.parse(savedTodos);
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

