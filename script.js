// Selecting elements
const addBtn = document.getElementById('addTaskBtn');
const input = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Add button event listener
addBtn.addEventListener('click', function () {
  const taskText = input.value.trim();

  if (taskText === '') return;

  // Create list item
  const li = document.createElement('li');
  li.classList.add('task');

  // Create span (task content)
  const span = document.createElement('span');
  span.textContent = taskText;

  // Toggle complete class
  span.addEventListener('click', function () {
    li.classList.toggle('completed');
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.classList.add('remove-btn');

  // Remove task on click
  removeBtn.addEventListener('click', function () {
    taskList.removeChild(li);
  });

  // Append elements
  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);

  // Clear input
  input.value = '';
});
