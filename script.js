let todos = []; // Store tasks

const todoList = document.getElementById('todoList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

// Render all tasks
function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo.task;

    // Mark as done on click
    li.addEventListener('click', () => toggleTodo(index));

    // Style if completed
    if (todo.completed) li.classList.add('completed');

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent toggle
      deleteTodo(index);
    });

    li.appendChild(delBtn);
    todoList.appendChild(li);
  });
}

// Add a new task
function addTodo() {
  const task = taskInput.value.trim();
  if (task === '') return alert("Please enter a task");

  todos.push({ task, completed: false });
  taskInput.value = '';
  renderTodos();
}

// Delete a task
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Toggle completed
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Event listener for Add button
addBtn.addEventListener('click', addTodo);

// Initial render
renderTodos();
